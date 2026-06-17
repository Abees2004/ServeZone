from django.db import models

# Create your models here.


class Cateogory(models.Model):
    name = models.CharField()
    image = models.ImageField()
    description = models.TextField()
    status = models.BooleanField(default=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        indexes = [
            models.Index(fields=['status'], name='idx_category_status'),
        ]

    def __str__(self):
        return self.name


class ServiceProvider(models.Model):
    name = models.CharField(null=False, blank=False)
    service = models.ForeignKey('services.Cateogory', on_delete=models.CASCADE, default=1)
    partner = models.ForeignKey('users.User', on_delete=models.CASCADE, limit_choices_to={'is_staff': True})
    image = models.ImageField(upload_to='uploadsto/', null=True, blank=True, default=None)
    street_name = models.CharField()
    city = models.CharField()
    pincode = models.IntegerField()
    experience = models.IntegerField()
    price = models.IntegerField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    is_active = models.BooleanField(default=True, db_index=True)

    class Meta:
        indexes = [
            models.Index(fields=['partner'], name='idx_sp_partner'),
            models.Index(fields=['service'], name='idx_sp_service'),
            models.Index(fields=['is_active', 'service'], name='idx_sp_active_service'),
        ]


class PartnerServices(models.Model):
    partner = models.ForeignKey("services.ServiceProvider", on_delete=models.CASCADE)
    name = models.CharField()
    status = models.BooleanField(default=True)

    class Meta:
        indexes = [
            models.Index(fields=['partner'], name='idx_partnerservices_partner'),
        ]
