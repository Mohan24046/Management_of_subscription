from django.db import migrations, models
from django.utils import timezone


def preserve_preexisting_expired_subscriptions(apps, schema_editor):
    subscription = apps.get_model("subscriptions", "Subscription")
    subscription.objects.using(schema_editor.connection.alias).filter(
        end_date__lt=timezone.localdate()
    ).update(auto_delete_eligible=False)


class Migration(migrations.Migration):

    dependencies = [
        ("subscriptions", "0001_initial"),
    ]

    operations = [
        migrations.AddField(
            model_name="subscription",
            name="auto_delete_eligible",
            field=models.BooleanField(default=True),
        ),
        migrations.RunPython(
            preserve_preexisting_expired_subscriptions,
            migrations.RunPython.noop,
        ),
    ]
