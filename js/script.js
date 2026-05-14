var candies = [
    "Blue", 
    "Orange", 
    "Green", 
    "Yellow", 
    "Red", 
    "Purple"
]

var board = []

var rows = 9
var columns = 9

var score = 0

var currentCell
var otherCell


window.onload = function() {
    startGame()

    //1/10th of a second
    window.setInterval(function(){
        crushCandy()
        slideCandy()
        generateCandy()
    }, 100)
}

function getRandomCandy() {
    return candies[Math.floor(Math.random() * candies.length)] //0 - 5.99
}

function startGame() {
    for (let r = 0; r < rows; r++) {
        let row = []
        for (let c = 0; c < columns; c++) {
            // <img id="0-0" src="./assets/Red.png">
            let cell = document.createElement("img")
            cell.id = r.toString() + "-" + c.toString()
            cell.src = "./assets/" + getRandomCandy() + ".png"

            //DRAG FUNCTIONALITY
            cell.addEventListener("dragstart", dragStart) //click on a candy, initialize drag process
            cell.addEventListener("dragover", dragOver)  //clicking on candy, moving mouse to drag the candy
            cell.addEventListener("dragenter", dragEnter) //dragging candy onto another candy
            cell.addEventListener("dragleave", dragLeave) //leave candy over another candy
            cell.addEventListener("drop", dragDrop) //dropping a candy over another candy
            cell.addEventListener("dragend", dragEnd) //after drag process completed, we swap candies

            document.getElementById("board").append(cell)
            row.push(cell)
        }
        board.push(row)
    }

    console.log(board)
}

function dragStart() {
    //this refers to cell that was clicked on for dragging
    currentCell = this
}

function dragOver(e) {
    e.preventDefault()
}

function dragEnter(e) {
    e.preventDefault()
}

function dragLeave() {

}

function dragDrop() {
    //this refers to the target tile that was dropped on
    otherCell = this
}

function dragEnd() {

    if (currentCell.src.includes("blank") || otherCell.src.includes("blank")) {
        return
    }

    let currentCoords = currentCell.id.split("-") // id="0-0" -> ["0", "0"]
    let r = parseInt(currentCoords[0])
    let c = parseInt(currentCoords[1])

    let otherCoords = otherCell.id.split("-")
    let r2 = parseInt(otherCoords[0])
    let c2 = parseInt(otherCoords[1])

    let moveLeft = c2 == c-1 && r == r2
    let moveRight = c2 == c+1 && r == r2

    let moveUp = r2 == r-1 && c == c2
    let moveDown = r2 == r+1 && c == c2

    let isAdjacent = moveLeft || moveRight || moveUp || moveDown;

    if (isAdjacent) {
        let currentImg = currentCell.src
        let otherImg = otherCell.src
        currentCell.src = otherImg
        otherCell.src = currentImg

        let validMove = checkValid()
        if (!validMove) {
            let currentImg = currentCell.src
            let otherImg = otherCell.src
            currentCell.src = otherImg
            otherCell.src = currentImg    
        }
    }
}

function crushCandy() {
    //crushFive()
    //crushFour()
    crushThree()
    document.getElementById("score").innerText = score

}

function crushThree() {
    //check rows
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns-2; c++) {
            let candy1 = board[r][c]
            let candy2 = board[r][c+1]
            let candy3 = board[r][c+2]
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {
                candy1.src = "./assets/blank.png"
                candy2.src = "./assets/blank.png"
                candy3.src = "./assets/blank.png"
                score += 30
            }
        }
    }

    //check columns
    for (let c = 0; c < columns; c++) {
        for (let r = 0; r < rows-2; r++) {
            let candy1 = board[r][c]
            let candy2 = board[r+1][c]
            let candy3 = board[r+2][c]
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {
                candy1.src = "./assets/blank.png"
                candy2.src = "./assets/blank.png"
                candy3.src = "./assets/blank.png"
                score += 30
            }
        }
    }
}

function checkValid() {
    //check rows
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns-2; c++) {
            let candy1 = board[r][c]
            let candy2 = board[r][c+1]
            let candy3 = board[r][c+2]
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {
                return true
            }
        }
    }

    //check columns
    for (let c = 0; c < columns; c++) {
        for (let r = 0; r < rows-2; r++) {
            let candy1 = board[r][c]
            let candy2 = board[r+1][c]
            let candy3 = board[r+2][c]
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {
                return true
            }
        }
    }

    return false
}


function slideCandy() {
    for (let c = 0; c < columns; c++) {
        let ind = rows - 1
        for (let r = columns-1; r >= 0; r--) {
            if (!board[r][c].src.includes("blank")) {
                board[ind][c].src = board[r][c].src
                ind -= 1
            }
        }

        for (let r = ind; r >= 0; r--) {
            board[r][c].src = "./assets/blank.png"
        }
    }
}

function generateCandy() {
    for (let c = 0; c < columns;  c++) {
        if (board[0][c].src.includes("blank")) {
            board[0][c].src = "./assets/" + getRandomCandy() + ".png"
        }
    }
}