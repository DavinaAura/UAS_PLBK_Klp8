from django.db import models

class Payment(models.Model):
    bill_id = models.IntegerField()
    payer = models.CharField(max_length=150)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=50, default='Tertunda')
    paid_at = models.DateTimeField(auto_now_add=True)
    note = models.TextField(blank=True)

    def __str__(self):
        return f"{self.payer} - {self.amount}"
