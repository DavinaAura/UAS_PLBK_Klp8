from django.urls import include, path

urlpatterns = [
    path('api/groups/', include('groups.urls')),
]
