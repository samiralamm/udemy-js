/*
for (let i = 0; i < 4; i++) {
    const element = boards[i];
    console.log(element);
}
for (let index = 0; index < boards.length; index++) {
    const element = boards[index];
    console.log(element);
}
*/
function accessItems(params) {
    let boards = ["CBSE", "BSEB", "ICSE"];
    for (let i = 0; i < boards.length; i++) {
    greetStudents(boards[i]);
}
}

function greetStudents(boardName) {
    console.log(`Hello ${boardName}`);
}

accessItems();
greetStudents();