from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ("subscriptions", "0002_subscription_auto_delete_eligible"),
    ]

    operations = [
        migrations.RemoveField(
            model_name="subscription",
            name="auto_delete_eligible",
        ),
    ]
