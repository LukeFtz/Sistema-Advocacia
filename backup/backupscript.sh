#!bin/bash
mkdir data
docker run --rm --volumes-from django-app -v $(pwd)/data:/data ubuntu tar cvf /data/media.tar /media
docker run --rm --volumes-from django-app -v $(pwd)/data:/data ubuntu tar cvf /data/static.tar /static
docker run --rm --volumes-from postgres -v $(pwd)/data:/data ubuntu tar cvf /data/data.tar /var/lib/postgresql/data
tar -cvf ./data/backup.tar ./data/media.tar ./data/static.tar ./data/data.tar
aws s3 cp ./data/backup.tar s3://np-advocacia-backup/backup.tar