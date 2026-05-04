let candies = [
    "Blue",
    "Red",
    "Green",
    "Yellow",
    "Purple",
    "Orange"
]

let board = []

let row = 9
let columns = 9

let score = 0

let currentCell
let otherCell

window.onload = function() {
    startGame()

    // 1/10th of second
    window.setInterval(function() {
        crushCandies()
        slideCandy()
        generateCandy()
    }, 100)
}

function getRandomCandy() {
    return candies[Math.floor(Math.random() * candies.length)] // 0 - 5.999...
}

function startGame() {
    for (let r = 0; r < row; r++) {
        let row = []
        for (let c = 0; c < columns; c++) {
            // <img id="0-0" src="../assets/Blue.png">
            let cell = document.createElement("img")
            cell.id = r.toString() + "-" + c.toString()
            cell.src = "../assets/" + getRandomCandy() + ".png"

            // drag functionality
            cell.addEventListener("dragstart", dragStart) // click and hold on a candy, initial drag process
            cell.addEventListener("dragover", dragOver) // moving the candy
            cell.addEventListener("dragenter", dragEnter) // hovering over a candy (dragging a candy over another)
            cell.addEventListener("dragleave", dragLeave) // leaving candy over another
            cell.addEventListener("drop", dragDrop) // dropping the candy over another
            cell.addEventListener("dragend", dragEnd) // swap candies after dragging process is done

            document.getElementById("board").append(cell)
            row.push(cell)
        }
        board.push(row)
    }

    console.log(board)
}    

function dragStart() {
    // this refers to cell that was clicked on for dragging
    currentCell = this
}

function dragOver(e) {
    e.preventDefault() // allow dropping by preventing default behavior
}

function dragEnter(e) {
    e.preventDefault() // allow dropping by preventing default behavior
}

function dragLeave() {
    // this refers to cell that was hovered over
}

function dragDrop() {
    // this refers to cell that was dropped on
    otherCell = this
}

function dragEnd() {

    if (currentCell.src.includes("blank") || otherCell.src.includes("blank")) {
        return 
    }

    let currentCoords = currentCell.id.split("-") // ["0", "0"]
    let r = parseInt(currentCoords[0]) // 0
    let c = parseInt(currentCoords[1]) // 0

    let otherCoords = otherCell.id.split("-") // ["0", "1"]
    let r2 = parseInt(otherCoords[0]) // 0
    let c2 = parseInt(otherCoords[1]) // 1

    let moveLeft = c2 == c-1 && r == r2
    let moveRight = c2 == c+1 && r == r2
    let moveUp = r2 == r-1 && c == c2
    let moveDown = r2 == r+1 && c == c2

    let isAdjacent = moveLeft || moveRight || moveUp || moveDown

    if (isAdjacent) {
        let currrentImg = currentCell.src
        let otherImg = otherCell.src
        currentCell.src = otherImg
        otherCell.src = currrentImg

        let validMove = checkValid()
        if (!validMove) {
            // swap back if move is not valid
            let currrentImg = currentCell.src
            let otherImg = otherCell.src
            currentCell.src = otherImg
            otherCell.src = currrentImg
        }
    }

}

function crushCandies() {
    // crushFive()
    // crushFour()
    crushThree()
    document.getElementById("score").innerText = score
}

function crushThree() {
    // check rows
    for (let r = 0; r < row; r++) {
        for (let c = 0; c < columns - 2; c++) {
            let candy1 = board[r][c]
            let candy2 = board[r][c+1]
            let candy3 = board[r][c+2]
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {
                candy1.src = "../assets/blank.png"
                candy2.src = "../assets/blank.png"
                candy3.src = "../assets/blank.png"
                score += 30
            }
        }
    }

    // check columns
    for (let c = 0; c < columns; c++) {
        for (let r = 0; r < row - 2; r++) {
            let candy1 = board[r][c]
            let candy2 = board[r+1][c]
            let candy3 = board[r+2][c]
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {
                candy1.src = "../assets/blank.png"
                candy2.src = "../assets/blank.png"
                candy3.src = "../assets/blank.png"
                score += 30
            }
        }
    }
}

function checkValid() {
    // check rows
    for (let r = 0; r < row; r++) {
        for (let c = 0; c < columns - 2; c++) {
            let candy1 = board[r][c]
            let candy2 = board[r][c+1]
            let candy3 = board[r][c+2]
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {
                return true
            }
        }
    }

    // check columns
    for (let c = 0; c < columns; c++) {
        for (let r = 0; r < row - 2; r++) {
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
        for (let r = columns - 1; r >= 0; r--) {
            if (!board[r][c].src.includes("blank")) {
                board[ind][c].src = board[r][c].src
                ind -= 1
            }
        }
    }
    for (let r = ind; r >= 0; r--) {
        board[r][c].src = "../assets/blank.png"
    }
}

function generateCandy() {
    for (let c = 0; c < columns; c++) {
        if (board[0][c].src.includes("blank")) {
            board[0][c].src = "../assets/" + getRandomCandy() + ".png"
        }
    }
}