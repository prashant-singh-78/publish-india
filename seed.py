import os
import django
import random
from django.utils import timezone
from datetime import timedelta

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth.models import User
from core.marketplace.models import Project, Category
from core.business.models import Order, Wallet, WalletTransaction
from decimal import Decimal

def seed():
    print("Clearing old data...")
    Order.objects.all().delete()
    Project.objects.all().delete()
    Category.objects.all().delete()
    Wallet.objects.all().delete()
    User.objects.exclude(is_superuser=True).delete()

    print("Creating users...")
    publisher = User.objects.create_user(username='publisher1', email='pub@example.com', password='password123')
    client = User.objects.create_user(username='client1', email='client@example.com', password='password123')

    # Create Wallet for publisher
    Wallet.objects.create(publisher=publisher, available_balance=Decimal('150.00'), total_earned=Decimal('500.00'))

    print("Creating categories...")
    cat_web = Category.objects.create(name='Web Templates', slug='web-templates')
    cat_api = Category.objects.create(name='APIs', slug='apis')

    print("Creating projects...")
    p1 = Project.objects.create(
        publisher=publisher,
        category=cat_web,
        title='React Admin Template',
        slug='react-admin-template',
        short_description='A premium react admin dashboard template.',
        detailed_description='Detailed description here...',
        price=Decimal('49.00'),
        status='published'
    )
    
    p2 = Project.objects.create(
        publisher=publisher,
        category=cat_api,
        title='E-commerce API',
        slug='ecommerce-api',
        short_description='Ready to use nodejs e-commerce API.',
        detailed_description='Detailed description here...',
        price=Decimal('29.00'),
        status='published'
    )

    print("Creating orders...")
    # Add some orders for Analytics
    for i in range(5):
        Order.objects.create(
            project=p1,
            client=client,
            amount=p1.price,
            currency='USD',
            status='completed',
            publisher_earnings=p1.price * Decimal('0.8'),
            platform_fee=p1.price * Decimal('0.2'),
            created_at=timezone.now() - timedelta(days=i*5)
        )

    for i in range(3):
        Order.objects.create(
            project=p2,
            client=client,
            amount=p2.price,
            currency='USD',
            status='completed',
            publisher_earnings=p2.price * Decimal('0.8'),
            platform_fee=p2.price * Decimal('0.2'),
            created_at=timezone.now() - timedelta(days=i*10)
        )

    print("Database seeded successfully!")

if __name__ == '__main__':
    seed()
