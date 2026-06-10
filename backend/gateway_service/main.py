from fastapi import FastAPI, Request, Response, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx
import os

app = FastAPI(title='SplitBill Smart API Gateway')

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

SERVICE_MAP = {
    'auth': os.getenv('GATEWAY_AUTH_URL', 'http://localhost:8000/api/auth'),
    'groups': os.getenv('GATEWAY_GROUP_URL', 'http://localhost:8001/api/groups'),
    'bills': os.getenv('GATEWAY_BILL_URL', 'http://localhost:8002/api/bills'),
    'payments': os.getenv('GATEWAY_PAYMENT_URL', 'http://localhost:8003/api/payments'),
}

async def proxy_request(request: Request, service_url: str, path: str):
    method = request.method
    url = f"{service_url}/{path}" if path else service_url

    headers = {key: value for key, value in request.headers.items() if key.lower() not in {'host', 'content-length'}}
    body = await request.body()

    async with httpx.AsyncClient() as client:
        try:
            response = await client.request(
                method,
                url,
                headers=headers,
                params=request.query_params,
                content=body,
                timeout=30.0,
            )
        except httpx.RequestError as exc:
            raise HTTPException(status_code=502, detail=f'Bad gateway: {exc}')

    return Response(
        content=response.content,
        status_code=response.status_code,
        headers={key: value for key, value in response.headers.items() if key.lower() != 'content-encoding'},
        media_type=response.headers.get('content-type'),
    )

@app.get('/api/health')
async def health_check():
    return {'status': 'ok'}

@app.api_route('/api/{service}', methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'])
@app.api_route('/api/{service}/{path:path}', methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'])
async def route_service(service: str, request: Request, path: str = ''):
    base_url = SERVICE_MAP.get(service)
    if not base_url:
        raise HTTPException(status_code=404, detail='Service not found')
    return await proxy_request(request, base_url, path)
