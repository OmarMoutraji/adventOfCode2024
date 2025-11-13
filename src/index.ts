import { readFileSync } from "fs";

const textInput = readFileSync("src/input.txt", "utf-8");
const lineReports = textInput.split("\n");

const reports = lineReports.map(r => r.split(" ").map(n => +n));

let safeReports = 0;
for (const report of reports) {
    if (report.length <= 1) {
        safeReports++;
        continue;
    }
    if (report[0] < report[1] && checkDifferenceLevel(report[0], report[1])) {
        if (report.length === 2) safeReports++;
        else if (checkIfAllIncreasing(report)) safeReports++;
        continue;
    }
    if (report[0] > report[1] && checkDifferenceLevel(report[0], report[1])) {
        if (report.length === 2) safeReports++;
        else if (checkIfAllDecreasing(report)) safeReports++;
    }
}


console.log(safeReports + " reports are safe");


function checkIfAllIncreasing(report: number[]) {
    for (let i = 1; i < report.length - 1; i++) {
        if (report[i] >= report[i + 1]
            || !checkDifferenceLevel(report[i], report[i + 1]))
            return false;
    }
    return true;
}

function checkIfAllDecreasing(report: number[]) {
    for (let i = 1; i < report.length - 1; i++) {
        if (report[i] <= report[i + 1]
            || !checkDifferenceLevel(report[i], report[i + 1]))
            return false;
    }
    return true;
}

function checkDifferenceLevel(a: number, b: number) {
    const diff = Math.abs(a - b);
    if (diff >= 1 && diff <= 3)
        return true;
    return false;
}
