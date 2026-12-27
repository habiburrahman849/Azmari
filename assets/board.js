"use strict";

/*
  board.js
  The 5 × 5 board and the only legal paths.
  Loaded by index.html before rules.js.
  Points are numbered 0–24 in code and shown as points 1–25.
*/

(function (root) {
    const Azmari = root.Azmari || (root.Azmari = {});

    const SIZE = 5;
    const POINT_COUNT = 25;

    function index(row, col) {
        return row * SIZE + col;
    }

    function coords(point) {
        return {
            row: Math.floor(point / SIZE),
            col: point % SIZE
        };
    }

    function pointNumber(point) {
        return point + 1;
    }

    function pointLabel(point) {
        const spot = coords(point);
        return "Point " + pointNumber(point) +
            " (row " + (spot.row + 1) + ", column " + (spot.col + 1) + ")";
    }

    /*
      Percent position of each intersection inside the board square.
      Rows run top to bottom, columns left to right.
    */
    function position(point) {
        const spot = coords(point);
        return {
            x: 12 + spot.col * 19,
            y: 12 + spot.row * 19
        };
    }

    /*
      Diagonal lines copied from the classic Alquerque board.
      Each of the 16 squares has exactly one diagonal, alternating
      direction. Orthogonal lines are added separately.

      •——•——•——•——•
      |\ | /|\ | /|
      | \|/ | \|/ |
      •——•——•——•——•
      | /|\ | /|\ |
      |/ | \|/ | \|
      •——•——•——•——•
      |\ | /|\ | /|
      | \|/ | \|/ |
      •——•——•——•——•
      | /|\ | /|\ |
      |/ | \|/ | \|
      •——•——•——•——•
    */
    const DIAGONAL_LINES = [
        [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]],
        [[0, 2], [1, 3], [2, 4]],
        [[2, 0], [3, 1], [4, 2]],
        [[0, 4], [1, 3], [2, 2], [3, 1], [4, 0]],
        [[2, 4], [3, 3], [4, 2]],
        [[0, 2], [1, 1], [2, 0]]
    ];

    const neighbors = [];
    for (let point = 0; point < POINT_COUNT; point++) {
        neighbors.push([]);
    }

    const edges = [];
    const seen = new Set();

    function addEdge(a, b) {
        if (a === b) {
            return;
        }
        const key = a < b ? a + "-" + b : b + "-" + a;
        if (seen.has(key)) {
            return;
        }
        seen.add(key);
        edges.push([a, b]);
        neighbors[a].push(b);
        neighbors[b].push(a);
    }

    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            if (col + 1 < SIZE) {
                addEdge(index(row, col), index(row, col + 1));
            }
            if (row + 1 < SIZE) {
                addEdge(index(row, col), index(row + 1, col));
            }
        }
    }

    DIAGONAL_LINES.forEach(function (line) {
        for (let step = 0; step < line.length - 1; step++) {
            const from = line[step];
            const to = line[step + 1];
            addEdge(index(from[0], from[1]), index(to[0], to[1]));
        }
    });

    neighbors.forEach(function (list) {
        list.sort(function (a, b) {
            return a - b;
        });
    });

    function areConnected(from, to) {
        if (from === to || from < 0 || to < 0 || from >= POINT_COUNT || to >= POINT_COUNT) {
            return false;
        }
        return neighbors[from].indexOf(to) !== -1;
    }

    function getNeighbors(point) {
        if (point < 0 || point >= POINT_COUNT) {
            return [];
        }
        return neighbors[point].slice();
    }

    /*
      The next point beyond `mid` when walking in the same direction
      as from → mid. Returns null when that point is off the board
      or the board has no line for the second step.
    */
    function continueStraight(from, mid) {
        const start = coords(from);
        const middle = coords(mid);
        const rowStep = middle.row - start.row;
        const colStep = middle.col - start.col;
        const landingRow = middle.row + rowStep;
        const landingCol = middle.col + colStep;

        if (landingRow < 0 || landingCol < 0 || landingRow >= SIZE || landingCol >= SIZE) {
            return null;
        }

        const landing = index(landingRow, landingCol);
        if (!areConnected(mid, landing)) {
            return null;
        }
        return landing;
    }

    function diagonalEdgeCount() {
        return edges.filter(function (edge) {
            const a = coords(edge[0]);
            const b = coords(edge[1]);
            return a.row !== b.row && a.col !== b.col;
        }).length;
    }

    Azmari.board = {
        SIZE: SIZE,
        POINT_COUNT: POINT_COUNT,
        edges: edges,
        index: index,
        coords: coords,
        pointNumber: pointNumber,
        pointLabel: pointLabel,
        position: position,
        areConnected: areConnected,
        getNeighbors: getNeighbors,
        continueStraight: continueStraight,
        diagonalEdgeCount: diagonalEdgeCount
    };
})(typeof window !== "undefined" ? window : globalThis);
