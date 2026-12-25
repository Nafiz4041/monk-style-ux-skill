cd /d/Claude/ghuriwala/raw/osm
one() { for t in 1 2 3 4 5 6; do for h in overpass-api.de overpass.kumi.systems; do curl -s -m 70 -A "map-client/1.0" -o $1.json --data-urlencode "data@q$1.txt" https://$h/api/interpreter; if grep -q '"elements"' $1.json; then echo "$1 ok $h $(wc -c < $1.json)"; return; fi; done; sleep 25; done; echo "$1 failed"; }
one a
one b
