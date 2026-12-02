import {readFile} from 'node:fs/promises';

const WAYPOINTS = ['r', 'o', 'y', 'g', 'b', 'v'];
const ID_FOR = {'r':6, 'o':1, 'y':2, 'g':3, 'b':4, 'v':5};

function dist_between(pos, next) {
    var curr = WAYPOINTS[pos%6]
    var dist = ID_FOR[next] - ID_FOR[curr]
    if (dist <= 0) { 
        dist += 6 
    }

    return dist;
}

function travel(program) {
    var position = 0;
    for (var i = 0; i < program.length-1; i++) {
        var waypoint = program.charAt(i);
        position += dist_between(position, waypoint);
    }

    return position;
}

readFile('../input/day2.txt')
    .then(res => res.toString())
    .then(program => {
        var optimized_program = [...program].sort((a, b) => ID_FOR[b] - ID_FOR[a]).join('');
        console.log("Program:\n", program, "\nOptimized:\n", optimized_program);
        console.log("Travelled:", travel(program));
        console.log("Optimized:", travel(optimized_program))
    });
