#!/bin/bash

kafka-producer-perf-test.sh \
--topic orders \
--num-records 100000 \
--record-size 1024 \
--throughput -1 \
--producer-props bootstrap.servers=kafka:9092