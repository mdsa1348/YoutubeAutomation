#!/bin/bash
# test pictures for several topics, three at a time:  bash t.sh "gears 1.6 5 8" "pulley 1.6 5 8"
for a in "$@"; do python sheet.py $a & while [ $(jobs -r | wc -l) -ge 3 ]; do sleep .3; done; done; wait
