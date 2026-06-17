from django.db import models


class Payment(models.Model):
    STATUS_CHOICES = [
        ('created', 'Created'),
        ('paid', 'Paid'),
        ('failed', 'Failed'),
    ]

    booking = models.OneToOneField(
        "bookings.Booking",
        on_delete=models.CASCADE,
        related_name="payment"
    )
    razorpay_order_id = models.CharField(max_length=255, unique=True)
    razorpay_payment_id = models.CharField(max_length=255, null=True, blank=True)
    razorpay_signature = models.CharField(max_length=512, null=True, blank=True)
    amount = models.IntegerField(help_text="Amount in paise")
    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default='created',
        db_index=True
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        indexes = [
            models.Index(fields=['razorpay_order_id'], name='idx_payment_order_id'),
        ]

    def __str__(self):
        return f"Payment {self.razorpay_order_id} - {self.status}"
