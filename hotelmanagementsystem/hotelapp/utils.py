import re
from PIL import Image

class Validate:
    @classmethod
    def email(cls, value):
        return bool(re.match(
            r'^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$',
            value))

    @classmethod
    def phone(cls, value):
        return bool(re.match(r"^(01|02|03|04|05|06|07|08|09)\d{8}$", value))

    @classmethod
    def avatar(cls, value):
        try:
            img = Image.open(value)
            img.verify()
            img.seek(0)
        except Exception as ex:
            return False
        return True