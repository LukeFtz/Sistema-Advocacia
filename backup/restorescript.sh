#!bin/bash
mkdir restore
aws s3 cp s3://np-advocacia-backup/backup.tar ./restore/backup.tar
tar -xvf restore/backup.tar -C restore
docker run --rm -v np-media:/media -v $(pwd)/restore/data/media.tar:/media.tar ubuntu tar xvf /media.tar
docker run --rm -v np-static:/static -v $(pwd)/restore/data/static.tar:/static.tar ubuntu tar xvf /static.tar
docker run --rm -v np-data:/var/lib/postgresql/data -v $(pwd)/restore/data/data.tar:/data.tar ubuntu tar xvf /data.tar