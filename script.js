// Get all div elements in the document
let cells = document.querySelectorAll('.cell');
let header = document.querySelector('.header');
let turn0= true; // Player 1's turn (X)
let score = document.querySelector('.scoreboard');
let oops = document.querySelector('.oop');
let news = document.querySelector('#new');




// Create an array to store the winning patterns
const winningPatterns = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal from top-left to bottom-right
    [2, 4, 6]  // Diagonal from top-right to bottom-left
];
// Add event listener to the "New Game" button
news.addEventListener('click', () => {
    // Reset all cells
    cells.forEach((cell) => {
        cell.innerText = ''; // Clear the cell content
        cell.style.pointerEvents = 'auto'; // Enable the cell
    });

    // Reset the game state
    turn0 = true; // Reset to Player 1's turn
    header.style.display = 'block'; // Show the header
    score.classList.add('hide'); // Hide the scoreboard
    score.innerText = ''; // Clear the scoreboard text
});

cells.forEach((cell ) => {
    cell.addEventListener('click', () => {
        if (turn0) {
            cell.innerText = 'X'; // Player 1's turn (X)
            turn0 = false; // Switch to Player 2's turn (O)
            header.style.display = 'none'; // Hide the header after Player 1's turn
        }
        else {
            cell.innerText = 'O'; // Player 2's turn (O)
            turn0 = true; // Switch to Player 1's turn (X)
        }   
        cell.style.pointerEvents = 'none'; // Disable the cell after it's clicked
       checkWinner(); // Check for a winner after each turn
 } );
});
 
checkWinner = () => {
    // Check for a winner
    for (let pattern of winningPatterns) {
        let pos1value = cells[pattern[0]].innerText;
        let pos2value = cells[pattern[1]].innerText;
        let pos3value = cells[pattern[2]].innerText;
        // Check if all three positions have the same value (X or O)
        if (pos1value === pos2value && pos2value === pos3value && pos1value !== '') {
            // If a winner is found, display an alert and reset the game
            showWinner(pos1value); // Show the winner
        }   
    }};

const showWinner = (winner) => {
    // Display the winner in the header
    score.classList.remove('hide');
    oops.innerText = `Player ${winner} wins!`;
    disabledCells();
    news.style.display='block'; // Disable all cells after a winner is found
    // Disable all cells after a winner is found
    };

const disabledCells = () => {
    for (let cell of cells) {   
        cell.style.pointerEvents = 'none'; // Disable all cells
    }       

};