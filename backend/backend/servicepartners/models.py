from django.db import models

# Create your models here.


class PartnerRegister(models.Model):
    STATUS_CHOICES = [
        ('P', 'pending'),
        ('A', 'approved'),
        ('R', 'rejected'),
    ]
    partner = models.ForeignKey('users.User', on_delete=models.CASCADE)
    service = models.ForeignKey('services.Cateogory', on_delete=models.CASCADE)
    name = models.CharField()
    image = models.ImageField(upload_to='uploadsto/', null=True, blank=True, default=None)
    experience = models.IntegerField()
    price = models.IntegerField()
    street_name = models.CharField()
    city = models.CharField()
    pincode = models.IntegerField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    status = models.CharField(
        max_length=1,
        choices=STATUS_CHOICES,
        default='P',
        db_index=True
    )

    class Meta:
        indexes = [
            models.Index(fields=['status'], name='idx_partnerreg_status'),
            models.Index(fields=['partner'], name='idx_partnerreg_partner'),
        ]

    def __str__(self):
        return f"{self.partner.username} {self.service}"