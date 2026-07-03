kafka-consumer-groups.sh \
  --bootstrap-server localhost:9092 \
  --group analytics-cg \
  --reset-offsets \
  --shift-by -100 \
  --topic orders \
  --execute