from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.

    
class User(AbstractUser):
    image=models.ImageField(upload_to='user_profile/',null=True,blank=True)
    phno=models.IntegerField(null=True,blank=True)
    bio=models.TextField(null=True,blank=True)

    def __str__(self):
        return self.username

 