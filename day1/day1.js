import {readFile} from 'node:fs/promises';

function topn(dict, uniqueTokens, n, descending) {
    uniqueTokens.sort((a, b) => descending ? dict[a]-dict[b] : dict[b]-dict[a]);
    var result = 1;
    for (var i = 0; i < n; i++) {
        result *= uniqueTokens[i];
    }
    return result;
}

readFile('../input/day1.txt')
    .then(res => res.toString())
    .then(text => {
        var tokens = text.split('\n')
        var uniqueTokens = [];
        var dict = {};
        for (var i = 0; i < tokens.length; i++) {
            if (tokens[i] !== '')
            {
                if (dict[tokens[i]] === undefined) {
                    uniqueTokens.push(tokens[i])
                    dict[tokens[i]] = 0;
                }
                dict[tokens[i]]++;
            }
        }

        console.log("Top 3:", topn(dict, uniqueTokens, 3, false));
        console.log("Bottom 3:", topn(dict, uniqueTokens, 3, true));
    });
