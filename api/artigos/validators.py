from django.core.exceptions import ValidationError
from django.utils.translation import gettext_lazy as _
import os

def validate_icon_extension(value):
    ext = os.path.splitext(value.name)[1]  # [0] returns path & filename
    valid_extensions = ['.png', '.svg'] # populate with the extensions that you allow / want
    if not ext.lower() in valid_extensions:
        raise ValidationError('Unsupported file extension.')

def validate_rating(value):
    if not(value >= 1) and not(value <= 5):
        raise ValidationError(
            _("%(value)s is not valid"),
            params={"value": value},
        )