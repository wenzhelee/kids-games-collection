// 主JavaScript文件
let currentGame = null;

function loadGame(gameName) {
    const container = document.getElementById('game-container');
    container.style.display = 'block';

    // 隐藏之前的iframe
    if(currentGame) {
        document.getElementById(currentGame).style.display = 'none';
    }

    // 如果游戏已经加载过，直接显示
    if(document.getElementById(gameName)) {
        document.getElementById(gameName).style.display = 'block';
        currentGame = gameName;
        return;
    }

    // 创建新的iframe来加载游戏
    const iframe = document.createElement('iframe');
    iframe.id = gameName;
    iframe.src = `games/${gameName}/index.html`;
    iframe.className = 'game-frame';
    container.appendChild(iframe);

    currentGame = gameName;
}

// 家庭游戏集合 - 井字棋游戏
function initializeTicTacToe() {
    const board = Array(9).fill(null);
    let currentPlayer = 'X';
    let gameActive = true;

    const statusDisplay = document.getElementById('status');
    const cells = document.querySelectorAll('.tic-tac-toe-cell');

    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    function handleCellClick(clickedCellEvent) {
        const clickedCell = clickedCellEvent.target;
        const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

        if (board[clickedCellIndex] !== null || !gameActive) {
            return;
        }

        board[clickedCellIndex] = currentPlayer;
        clickedCell.textContent = currentPlayer;

        checkResult();
    }

    function checkResult() {
        let roundWon = false;
        for (let i = 0; i < winningConditions.length; i++) {
            const [a, b, c] = winningConditions[i];
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                roundWon = true;
                break;
            }
        }

        if (roundWon) {
            statusDisplay.textContent = `玩家 ${currentPlayer} 获胜!`;
            gameActive = false;
            return;
        }

        if (!board.includes(null)) {
            statusDisplay.textContent = '平局!';
            gameActive = false;
            return;
        }

        // 切换玩家
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusDisplay.textContent = `当前玩家: ${currentPlayer}`;
    }

    // 添加事件监听器到每个单元格
    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
}

// 记忆配对游戏初始化函数
function initializeMemoryMatch() {
    const symbols = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼']; // 动物表情
    let cards = [...symbols, ...symbols]; // 每个符号复制一份
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;

    // 洗牌
    cards.sort(() => Math.random() - 0.5);

    const gameGrid = document.querySelector('.memory-grid');
    if (!gameGrid) {
        console.error('找不到记忆配对游戏网格元素');
        return;
    }

    // 清空现有内容
    gameGrid.innerHTML = '';

    // 创建卡片
    cards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.setAttribute('data-index', index);
        card.textContent = '?'; // 初始显示问号

        card.addEventListener('click', () => flipCard(card, symbol));
        gameGrid.appendChild(card);
    });

    function flipCard(card, symbol) {
        if (flippedCards.length === 2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
            return;
        }

        card.textContent = symbol;
        card.classList.add('flipped');
        flippedCards.push({card, symbol});

        if (flippedCards.length === 2) {
            moves++;

            if (flippedCards[0].symbol === flippedCards[1].symbol) {
                // 匹配成功
                flippedCards[0].card.classList.add('matched');
                flippedCards[1].card.classList.add('matched');
                flippedCards = [];
                matchedPairs++;

                if (matchedPairs === symbols.length) {
                    setTimeout(() => {
                        alert(`恭喜! 你在${moves}步内完成了游戏!`);
                    }, 500);
                }
            } else {
                // 不匹配，翻回去
                setTimeout(() => {
                    flippedCards[0].card.classList.remove('flipped');
                    flippedCards[1].card.classList.remove('flipped');
                    flippedCards[0].card.textContent = '?';
                    flippedCards[1].card.textContent = '?';
                    flippedCards = [];
                }, 1000);
            }
        }
    }
}

// 数字配对游戏初始化函数
function initializeNumberMatch() {
    let score = 0;
    const scoreDisplay = document.getElementById('score');
    const problemDisplay = document.getElementById('problem');
    const answerButtons = document.querySelectorAll('.answer-btn');

    generateProblem();

    function generateProblem() {
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        const operator = ['+', '-'][Math.floor(Math.random() * 2)];

        let problem;
        let answer;

        if(operator === '+') {
            problem = `${num1} + ${num2}`;
            answer = num1 + num2;
        } else {
            // 确保减法结果不为负数
            if(num1 >= num2) {
                problem = `${num1} - ${num2}`;
                answer = num1 - num2;
            } else {
                problem = `${num2} - ${num1}`;
                answer = num2 - num1;
            }
        }

        problemDisplay.textContent = problem;

        // 生成答案选项（包括正确答案和错误答案）
        const options = [answer];
        while(options.length < 4) {
            const offset = Math.floor(Math.random() * 5) + 1;
            const wrongAnswer = operator === '+' ? answer + offset : Math.max(0, answer - offset);
            if(!options.includes(wrongAnswer) && wrongAnswer !== answer) {
                options.push(wrongAnswer);
            }
        }

        // 打乱选项顺序
        options.sort(() => Math.random() - 0.5);

        // 设置按钮文本
        answerButtons.forEach((btn, index) => {
            btn.textContent = options[index];
            btn.disabled = false;
            btn.classList.remove('correct', 'incorrect');

            btn.onclick = () => checkAnswer(parseInt(btn.textContent), answer);
        });
    }

    function checkAnswer(selected, correct) {
        if(selected === correct) {
            score++;
            scoreDisplay.textContent = `得分: ${score}`;
            document.querySelectorAll('.answer-btn').forEach(btn => btn.disabled = true);
            setTimeout(generateProblem, 1000);
        } else {
            this.classList.add('incorrect');
            setTimeout(() => {
                this.classList.remove('incorrect');
            }, 500);
        }
    }
}

// 颜色识别游戏初始化函数
function initializeColorGame() {
    const colors = [
        { name: '红色', value: '#FF0000' },
        { name: '蓝色', value: '#0000FF' },
        { name: '绿色', value: '#00FF00' },
        { name: '黄色', value: '#FFFF00' },
        { name: '紫色', value: '#800080' },
        { name: '橙色', value: '#FFA500' },
        { name: '粉色', value: '#FFC0CB' },
        { name: '棕色', value: '#A52A2A' }
    ];

    let score = 0;
    const colorDisplay = document.querySelector('.color-display');
    const colorNameDisplay = document.querySelector('.color-name');
    const choicesContainer = document.querySelector('.color-choice-container');

    // 创建颜色选择按钮
    colors.forEach(color => {
        const choice = document.createElement('div');
        choice.className = 'color-choice';
        choice.style.backgroundColor = color.value;
        choice.dataset.color = color.name;
        choice.title = color.name;

        choice.addEventListener('click', () => checkColorChoice(color.name));
        choicesContainer.appendChild(choice);
    });

    generateColorTask();

    function generateColorTask() {
        const randomIndex = Math.floor(Math.random() * colors.length);
        const targetColor = colors[randomIndex];

        colorDisplay.style.backgroundColor = targetColor.value;
        colorNameDisplay.textContent = `点击 "${targetColor.name}" 颜色!`;
    }

    function checkColorChoice(selectedColor) {
        const targetColorName = colorNameDisplay.textContent.split('"')[1];

        if(selectedColor === targetColorName) {
            score++;
            colorDisplay.style.boxShadow = '0 0 20px #28a745';
            setTimeout(() => {
                colorDisplay.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
                generateColorTask();
            }, 500);
        } else {
            colorDisplay.style.boxShadow = '0 0 20px #dc3545';
            setTimeout(() => {
                colorDisplay.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
            }, 500);
        }
    }
}

// 当DOM加载完成后执行必要的初始化
document.addEventListener('DOMContentLoaded', function() {
    // 检查是否在游戏页面中
    if(document.getElementById('game-container')) {
        // 这是主页面，不需要特殊初始化
    }
});