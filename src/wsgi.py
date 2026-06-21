# This file is used to run the application with gunicorn in production.

from app import app as application

if __name__ == "__main__":
    application.run()
