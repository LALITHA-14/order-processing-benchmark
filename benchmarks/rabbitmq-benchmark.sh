java -jar rabbitmq-perf-test.jar \
  -uri amqp://guest:guest@localhost:5672 \
  -producers 1 -consumers 1 \
  -size 1024 -count 5000