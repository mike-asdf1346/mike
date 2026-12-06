// const canvas = document.getElementById('matrix-bg');
// const ctx = canvas.getContext('2d');

// let width, height, maxLines;
// const fontSize = 14;
// const lineHeight = 20;
// const THEME = "#fff702";

// /* ---------- 假的檔案系統 ---------- */
// const fs = {
// 	type: 'dir',
// 	children: {
// 		'about.txt': { type: 'file', content: ["Hi, I'm Mike Tsai.", "這似乎是一個虛擬的 linux 系統...", "Type 'help' to see available commands."] },
// 		'skills.txt': { type: 'file', content: ["front-end / Python / Linux / Networking / Cybersecurity"] },
// 		'projects': {
// 			type: 'dir',
// 			children: {
// 				'bio-link.md': { type: 'file', content: ["A cyberpunk-themed + therminal-themed link-in-bio site.", "You are looking at it right now."] },
// 				'readme.md': { type: 'file', content: ["# Projects", "Run `cat <filename>` to view details."] },
// 				'help.md': { type: 'file', content: ["there must be a folder called somewhat like secrets hidden somewhere"] },
// 				'huh.md': { type: 'file', content: ["我紫禁城拉"] },
				
// 			}
// 		},
// 		'.secrets': {
// 			type: 'dir',
// 			children: {
// 				'flag.txt': { type: 'file', content: ["MT{how_did_you_find_this}"] }
// 			}
// 		}
// 	}
// };

// /* ---------- 狀態 ---------- */
// const bootLines = [
// 	"Booting TerminalOS v1.0...",
// 	"[OK] Mounted /dev/sda1",
// 	"[OK] Started Network Manager",
// 	"[OK] Started SSH daemon",
// 	"[OK] Reached target Multi-User System",
// 	"",
// 	"login: guest",
// 	"Welcome. Type 'help' to get started."
// ];

// let state = {
// 	mode: 'booting',
// 	bootIndex: 0,
// 	bootTimer: 0,
// 	output: [],
// 	input: '',
// 	cwd: [],
// 	history: [],
// 	historyIndex: -1,
// 	// 記錄密碼模式狀態
// 	passwordMode: false,
// 	passwordTarget: null, // 密碼通過後要 cd 進去的資料夾名稱
// };
// // 我的生日。(你不應該看這邊的 >:(
// const SECRET_PASSWORD = "1101";

// function resize() {
// 	width = canvas.width = window.innerWidth;
// 	height = canvas.height = window.innerHeight;
// 	maxLines = Math.floor(height / lineHeight);
// }
// resize();
// window.addEventListener('resize', resize);

// /* ---------- 檔案系統工具 ---------- */
// function getNode(path) {
// 	let node = fs;
// 	for (const seg of path) {
// 		if (!node.children || !node.children[seg]) return null;
// 		node = node.children[seg];
// 	}
// 	return node;
// }

// function promptPath() {
// 	return state.cwd.length ? '~/' + state.cwd.join('/') : '~';
// }

// function pushOutput(text, color) {
// 	const lines = Array.isArray(text) ? text : [text];
// 	for (const l of lines) state.output.push({ text: l, color: color || '#c8c8c8' });
// }

// /* ---------- 指令處理 ---------- */
// const commandList = ['help', 'ls', 'cd', 'cat', 'pwd', 'whoami', 'date', 'clear', 'neofetch', 'echo', 'history', 'sudo', 'hack', 'exit'];

// function runCommand(raw) {
// 	const trimmed = raw.trim();
// 	if (trimmed) {
// 		state.history.push(trimmed);
// 		state.historyIndex = state.history.length;
// 	}
// 	pushOutput(`guest@mike:${promptPath()}$ ${raw}`, THEME);

// 	const [cmd, ...args] = trimmed.split(/\s+/);
// 	const arg = args.join(' ');

// 	switch (cmd) {
// 		case '':
// 			break;
// 		case 'help':
// 			pushOutput([
// 				"Available commands:",
// 				"  ls, cd <dir>, cat <file>, pwd, whoami, date,",
// 				"  neofetch, echo <text>, history, clear, sudo, exit"
// 			]);
// 			break;
// 		case 'ls': {
// 			const node = getNode(state.cwd);
// 			const names = Object.keys(node.children || {}).filter(n => !n.startsWith('.'));
// 			pushOutput(names.map(n => node.children[n].type === 'dir' ? n + '/' : n).join('   ') || '');
// 			break;
// 		}
// 		case 'cd': {
// 			if (!arg || arg === '~') { state.cwd = []; break; }
// 			if (arg === '..') { state.cwd.pop(); break; }
// 			const node = getNode(state.cwd);
// 			const target = node.children && node.children[arg];
// 			if (!target || target.type !== 'dir') {
// 				pushOutput(`cd: ${arg}: No such directory`, '#ff4f4f');
// 				break;
// 			}
// 			if (arg === '.secrets') {
// 				state.passwordMode = true;
// 				state.passwordTarget = arg;
// 				pushOutput('Password required to access this directory.', THEME);
// 				pushOutput('Hint: 你知道我的生日嗎?', '#a0a0a0');
// 				break;
// 			}
// 			state.cwd.push(arg);
// 			break;
// 		}
// 		case 'cat': {
// 			if (!arg) { pushOutput('cat: missing file operand', '#ff4f4f'); break; }
// 			const node = getNode(state.cwd);
// 			const target = node.children && node.children[arg];
// 			if (!target) pushOutput(`cat: ${arg}: No such file`, '#ff4f4f');
// 			else if (target.type === 'dir') pushOutput(`cat: ${arg}: Is a directory`, '#ff4f4f');
// 			else pushOutput(target.content);
// 			break;
// 		}
// 		case 'pwd':
// 			pushOutput('/home/guest' + (state.cwd.length ? '/' + state.cwd.join('/') : ''));
// 			break;
// 		case 'whoami':
// 			pushOutput('guest');
// 			break;
// 		case 'date':
// 			pushOutput(new Date().toString());
// 			break;
// 		case 'clear':
// 			state.output = [];
// 			break;
// 		case 'neofetch':
// 			pushOutput([
// 				"   ___          guest@mike",
// 				"  /   \\         ------------",
// 				" | o o |        OS: TerminalOS x86_64",
// 				"  \\_^_/         Shell: bash 5.2",
// 				"  /   \\         Uptime: " + Math.floor(performance.now() / 60000) + " min",
// 				" /     \\        Theme: Yellow-on-Black"
// 			], THEME);
// 			break;
// 		case 'echo':
// 			pushOutput(arg);
// 			break;
// 		case 'history':
// 			pushOutput(state.history.map((h, i) => `  ${i + 1}  ${h}`));
// 			break;
// 		case 'sudo':
// 			pushOutput('guest is not in the sudoers file. This incident will be reported.', '#ff4f4f');
// 			break;
// 		case 'hack':
// 			pushOutput(['Initiating breach sequence...', 'ACCESS GRANTED'], '#4fff4f');
// 			break;
// 		case 'exit':
// 			pushOutput('Cannot exit the matrix.', '#ff4f4f');
// 			break;
// 		default:
// 			pushOutput(`command not found: ${cmd}`, '#ff4f4f');
// 	}

// 	while (state.output.length > maxLines * 4) state.output.shift();
// }

// /* ---------- 鍵盤輸入 ---------- */
// window.addEventListener('keydown', (e) => {
// 	if (state.passwordMode) {
// 	if (e.key === 'Enter') {
// 		e.preventDefault();
// 		if (state.input === SECRET_PASSWORD) {
// 			state.cwd.push(state.passwordTarget);
// 			pushOutput('Access granted.', '#4fff4f');
// 		} else {
// 			pushOutput('Access denied: incorrect password.', '#ff4f4f');
// 		}
// 		state.input = '';
// 		state.passwordMode = false;
// 		state.passwordTarget = null;
// 	} else if (e.key === 'Backspace') {
// 		e.preventDefault();
// 		state.input = state.input.slice(0, -1);
// 	} else if (e.key.length === 1) {
// 		e.preventDefault();
// 		state.input += e.key;
// 	}
// 	return; // 密碼模式下不往下跑原本的指令輸入邏輯
// }
// 	// 如果使用者正用 Tab 聚焦到頁面上真正的連結/元素，不要攔截鍵盤，避免破壞可及性
// 	if (document.activeElement && document.activeElement !== document.body) return;
// 	if (state.mode !== 'ready') return;

// 	if (e.key === 'Enter') {
// 		e.preventDefault();
// 		runCommand(state.input);
// 		state.input = '';
// 	} else if (e.key === 'Backspace') {
// 		e.preventDefault();
// 		state.input = state.input.slice(0, -1);
// 	} else if (e.key === 'ArrowUp') {
// 		e.preventDefault();
// 		if (state.historyIndex > 0) {
// 			state.historyIndex--;
// 			state.input = state.history[state.historyIndex] || '';
// 		}
// 	} else if (e.key === 'ArrowDown') {
// 		e.preventDefault();
// 		if (state.historyIndex < state.history.length - 1) {
// 			state.historyIndex++;
// 			state.input = state.history[state.historyIndex] || '';
// 		} else {
// 			state.historyIndex = state.history.length;
// 			state.input = '';
// 		}
// 	} else if (e.key === 'Tab') {
// 		e.preventDefault();
// 		const match = commandList.find(c => c.startsWith(state.input));
// 		if (match) state.input = match + ' ';
// 	} else if (e.key.length === 1) {
// 		e.preventDefault();
// 		state.input += e.key;
// 	}
// });

// /* ---------- 繪製 ---------- */
// function draw() {
// 	ctx.fillStyle = "#000000";
// 	ctx.fillRect(0, 0, width, height);
// 	ctx.font = fontSize + "px monospace";
// 	ctx.textBaseline = "top";

// 	if (state.mode === 'booting') {
// 		state.bootTimer++;
// 		if (state.bootTimer % 10 === 0 && state.bootIndex < bootLines.length) {
// 			pushOutput(bootLines[state.bootIndex], bootLines[state.bootIndex].includes('[OK]') ? '#4fff4f' : '#c8c8c8');
// 			state.bootIndex++;
// 		}
// 		if (state.bootIndex >= bootLines.length && state.bootTimer % 10 === 0) {
// 			state.mode = 'ready';
// 		}
// 	}

// 	let y = 20;
// 	for (const line of state.output.slice(-maxLines + 2)) {
// 		ctx.fillStyle = line.color;
// 		ctx.fillText(line.text, 16, y);
// 		y += lineHeight;
// 	}

// 	if (state.mode === 'ready') {
// 		const blink = Math.sin(Date.now() / 300) > 0;
// 		const masked = '*'.repeat(state.input.length);
// 		const promptText = state.passwordMode
// 			? `Password: ${masked}`
// 			: `guest@mike:${promptPath()}$ ${state.input}`;
// 		ctx.fillStyle = state.passwordMode ? '#ff4f4f' : THEME;
// 		ctx.fillText(promptText, 16, y);
// 		if (blink) {
// 			const w = ctx.measureText(promptText).width;
// 			ctx.fillRect(16 + w + 2, y, 8, fontSize);
// 		}
// 	}

// 	requestAnimationFrame(draw);
// }

// draw();

// draw();