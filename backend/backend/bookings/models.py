from django.db import models

# Create your models here.


class Booking(models.Model):
    Status_Choices = [
        ('P', 'Pending'),
        ('W', 'Waiting'),
        ('A', 'Approved'),
        ('R', 'Rejected'),
        ('C', 'Completed')
    ]
    user = models.ForeignKey("users.User", on_delete=models.CASCADE)
    service_provider = models.ForeignKey("services.ServiceProvider", on_delete=models.CASCADE)
    date = models.DateField(db_index=True)
    time_slot = models.TimeField()
    status = models.CharField(choices=Status_Choices, default='P', db_index=True)
    price = models.IntegerField()
    street_name = models.CharField()
    city = models.CharField()
    pincode = models.CharField()
    payment_deadline = models.DateTimeField(null=True, blank=True)
    approved_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        indexes = [
            models.Index(fields=['service_provider', 'date', 'status'], name='idx_booking_provider_date_st'),
            models.Index(fields=['user', 'status'], name='idx_booking_user_status'),
            models.Index(fields=['status', 'created_at'], name='idx_booking_status_created'),
        ]

    def __str__(self):
        return f"{self.date} - {self.time_slot}"
