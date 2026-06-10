from django.db import models

class Bill(models.Model):
    title = models.CharField(max_length=255)
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    due_date = models.DateField(null=True, blank=True)
    created_by = models.CharField(max_length=150, blank=True)
    group_id = models.IntegerField(null=True, blank=True)
    description = models.TextField(blank=True)
    items = models.JSONField(default=list, blank=True)
    status = models.CharField(max_length=50, default='aktif')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
