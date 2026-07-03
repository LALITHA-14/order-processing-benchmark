kafka-producer-perf-test.sh \
  --topic orders \
  --num-records 5000 \
  --record-size 1024 \
  --throughput -1 \
  --producer-props bootstrap.servers=localhost:9092