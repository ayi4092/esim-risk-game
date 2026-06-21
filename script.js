// Game data structure
const gameData = {
  scenes: [
    {
      id: 'start',
      label: '登機前',
      title: '你要怎麼連上旅途中的網路？',
      description: '你即將踏上一趟 7 天的海外旅程。到達目的地後，你需要保持與家人和工作的聯繫。',
      choices: [
        {
          text: '使用機場/飯店的免費 WiFi',
          risk: 85,
          consequence: 'wifi-free'
        },
        {
          text: '購買當地 SIM 卡',
          risk: 35,
          consequence: 'local-sim'
        },
        {
          text: '使用國際漫遊套餐',
          risk: 45,
          consequence: 'roaming'
        },
        {
          text: '購買 eSIM 虛擬卡',
          risk: 25,
          consequence: 'esim'
        }
      ]
    },
    {
      id: 'wifi-free',
      label: '第 1 天 - 連線',
      title: '你連上了機場的免費 WiFi',
      description: '方便是方便，但你知道嗎？公開 WiFi 網路上的資料可能被任何人攔截。',
      choices: [
        {
          text: '直接登入銀行 APP 查看帳戶',
          risk: 95,
          consequence: 'data-breach'
        },
        {
          text: '使用 VPN 後再進行敏感操作',
          risk: 15,
          consequence: 'wifi-safe'
        },
        {
          text: '只瀏覽新聞和社群媒體',
          risk: 40,
          consequence: 'wifi-social'
        }
      ]
    },
    {
      id: 'local-sim',
      label: '第 2 天 - 購卡',
      title: '你購買了當地 SIM 卡',
      description: '當地 SIM 卡通常有更好的訊號，但要提供個人資訊給營運商。',
      choices: [
        {
          text: '提供真實身份資訊',
          risk: 50,
          consequence: 'sim-real'
        },
        {
          text: '使用假名註冊',
          risk: 65,
          consequence: 'sim-fake'
        },
        {
          text: '購買預付卡，最少資訊',
          risk: 20,
          consequence: 'sim-prepaid'
        }
      ]
    },
    {
      id: 'roaming',
      label: '第 3 天 - 漫遊',
      title: '你使用國際漫遊套餐',
      description: '熟悉的電信公司網路相對安全，但費用不便宜，而且用量容易超標。',
      choices: [
        {
          text: '盡情使用，隨時分享動態和自拍',
          risk: 30,
          consequence: 'roaming-heavy'
        },
        {
          text: '只在重要時刻使用，大部分時間用 WiFi',
          risk: 25,
          consequence: 'roaming-light'
        },
        {
          text: '關閉行動數據，只用 WiFi',
          risk: 60,
          consequence: 'roaming-offline'
        }
      ]
    },
    {
      id: 'esim',
      label: '第 4 天 - eSIM',
      title: '你使用了 eSIM 虛擬卡',
      description: 'eSIM 是未來趨勢，但也意味著你的設備和數據更加數位化。',
      choices: [
        {
          text: '信任大品牌 eSIM 服務商',
          risk: 20,
          consequence: 'esim-trusted'
        },
        {
          text: '選擇便宜的新興 eSIM 服務商',
          risk: 55,
          consequence: 'esim-cheap'
        },
        {
          text: '混合使用 eSIM 和本地 WiFi',
          risk: 15,
          consequence: 'esim-hybrid'
        }
      ]
    },
    {
      id: 'data-breach',
      label: '第 5 天 - 危機',
      title: '你的銀行帳戶被盜用！',
      description: '你在公開 WiFi 上登入銀行帳戶，密碼被攔截。駭客正在轉移你的存款。',
      choices: [
        {
          text: '立即聯繫銀行凍結帳戶',
          risk: 40,
          consequence: 'breach-handled'
        },
        {
          text: '等回國後再處理',
          risk: 95,
          consequence: 'breach-ignored'
        }
      ]
    },
    {
      id: 'wifi-safe',
      label: '第 5 天 - 安全',
      title: '你安全地處理了所有交易',
      description: '使用 VPN 保護，你的銀行交易完全加密。駭客無法看到任何東西。',
      choices: [
        {
          text: '繼續謹慎使用網路',
          risk: 10,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'wifi-social',
      label: '第 5 天 - 追蹤',
      title: '你在社群媒體上分享了太多資訊',
      description: '你上傳了飯店位置、購物地點，甚至護照號碼的照片。詐騙集團正在關注你。',
      choices: [
        {
          text: '刪除所有貼文',
          risk: 50,
          consequence: 'social-removed'
        },
        {
          text: '繼續分享',
          risk: 85,
          consequence: 'social-targeted'
        }
      ]
    },
    {
      id: 'sim-real',
      label: '第 5 天 - 身份',
      title: '你的個人資訊被販售',
      description: '當地電信公司將你的護照資訊賣給行銷公司。未來幾個月內，你會收到大量詐騙簡訊。',
      choices: [
        {
          text: '更改所有密碼',
          risk: 40,
          consequence: 'identity-protected'
        },
        {
          text: '忽視這些簡訊',
          risk: 75,
          consequence: 'identity-exposed'
        }
      ]
    },
    {
      id: 'sim-fake',
      label: '第 5 天 - 違法',
      title: '你使用假名被警察攔住',
      description: '在這個國家，使用假身份購買 SIM 卡是違法的。你被罰款並被要求離開。',
      choices: [
        {
          text: '支付罰款並立即回國',
          risk: 100,
          consequence: 'journey-ended'
        }
      ]
    },
    {
      id: 'sim-prepaid',
      label: '第 5 天 - 隱私',
      title: '你的個人資訊得到了保護',
      description: '預付卡只需最少資訊，你的隱私安全。當然，如果卡片丟失，你也無法追蹤。',
      choices: [
        {
          text: '繼續享受旅程',
          risk: 10,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'roaming-heavy',
      label: '第 5 天 - 帳單',
      title: '你收到了天價帳單',
      description: '7 天的旅程，國際漫遊費用超過 NT$15,000。而且，你的位置資訊被完整記錄。',
      choices: [
        {
          text: '爭取電信公司減免',
          risk: 50,
          consequence: 'bill-disputed'
        },
        {
          text: '認賠並支付全額',
          risk: 70,
          consequence: 'bill-paid'
        }
      ]
    },
    {
      id: 'roaming-light',
      label: '第 5 天 - 平衡',
      title: '你找到了完美的平衡',
      description: '主要使用安全 WiFi，必要時才用漫遊。費用合理，隱私也受到保護。',
      choices: [
        {
          text: '結束旅程，回家',
          risk: 20,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'roaming-offline',
      label: '第 5 天 - 孤立',
      title: '你完全離線了',
      description: '沒有網路連線，你無法聯繫任何人。當你在陌生城市迷路時，這變成了問題。',
      choices: [
        {
          text: '購買緊急 WiFi 套餐',
          risk: 50,
          consequence: 'offline-rescued'
        }
      ]
    },
    {
      id: 'esim-trusted',
      label: '第 5 天 - 信任',
      title: '你的 eSIM 運作順利',
      description: '大品牌 eSIM 服務商提供了可靠的服務和良好的隱私保護。',
      choices: [
        {
          text: '完成旅程',
          risk: 10,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'esim-cheap',
      label: '第 5 天 - 漏洞',
      title: '你的數據被竊賣給第三方',
      description: '便宜的 eSIM 服務商以販售用戶數據為商業模式。你的位置記錄、聯絡人、瀏覽紀錄全被記錄。',
      choices: [
        {
          text: '更改所有帳戶密碼',
          risk: 60,
          consequence: 'data-compromised'
        }
      ]
    },
    {
      id: 'esim-hybrid',
      label: '第 5 天 - 謹慎',
      title: '你安全完成了整趟旅程',
      description: 'eSIM 用於通話，WiFi 用於數據。這是最安全的方式。',
      choices: [
        {
          text: '回家',
          risk: 5,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'breach-handled',
      label: '第 6 天 - 控制',
      title: '你及時阻止了損失',
      description: '銀行凍結了帳戶，駭客只盜走了 NT$500。旅程受到��影響，但問題得到了控制。',
      choices: [
        {
          text: '結束提早回國',
          risk: 80,
          consequence: 'journey-cut-short'
        },
        {
          text: '用現金完成剩餘旅程',
          risk: 50,
          consequence: 'journey-cash'
        }
      ]
    },
    {
      id: 'breach-ignored',
      label: '第 7 天 - 災難',
      title: '你的帳戶被完全掏空',
      description: '駭客盜走了你帳戶裡的所有積蓄（NT$120,000）。你被困在異鄉。',
      choices: [
        {
          text: '向銀行報案',
          risk: 90,
          consequence: 'journey-disaster'
        }
      ]
    },
    {
      id: 'social-removed',
      label: '第 6 天 - 補救',
      title: '你及時刪除了洩露的資訊',
      description: '雖然詐騙集團已經記錄了你的資訊，但至少不會有新的洩露。',
      choices: [
        {
          text: '完成旅程',
          risk: 40,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'social-targeted',
      label: '第 6 天 - 詐騙',
      title: '你成為了詐騙集團的目標',
      description: '詐騙集團假冒你的親戚，試圖從你家人那裡騙錢。幸好家人機警。',
      choices: [
        {
          text: '警告家人並停止所有分享',
          risk: 60,
          consequence: 'scam-prevented'
        }
      ]
    },
    {
      id: 'identity-protected',
      label: '第 6 天 - 防護',
      title: '你主動保護了自己的身份',
      description: '更改所有密碼後，詐騙簡訊漸漸減少。你的身份被保護了。',
      choices: [
        {
          text: '完成旅程',
          risk: 25,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'identity-exposed',
      label: '第 6 天 - 後果',
      title: '你的身份被用於詐騙',
      description: '詐騙集團用你的名義開設了線上帳戶。信用評分受損。',
      choices: [
        {
          text: '報警並提出身份盜竊申報',
          risk: 70,
          consequence: 'recovery-hard'
        }
      ]
    },
    {
      id: 'journey-ended',
      label: '旅程結束',
      title: '你的旅程被迫中止',
      description: '由於違反當地法律，你的旅程提前 5 天結束。',
      choices: []
    },
    {
      id: 'bill-disputed',
      label: '第 6 天 - 談判',
      title: '電信公司同意減免 50% 費用',
      description: '你的爭取成功了，最終只需支付 NT$7,500。',
      choices: [
        {
          text: '完成旅程',
          risk: 35,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'bill-paid',
      label: '第 6 天 - 後悔',
      title: '你為高昂費用後悔不已',
      description: '支付了 NT$15,000 後，你開始思考應該如何更聰明地使用網路。',
      choices: [
        {
          text: '完成旅程',
          risk: 60,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'offline-rescued',
      label: '第 6 天 - 救援',
      title: '你重新連線了',
      description: '購買緊急 WiFi 套餐後，你終於可以聯繫家人並繼續旅程。',
      choices: [
        {
          text: '完成旅程',
          risk: 30,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'data-compromised',
      label: '第 6 天 - 警覺',
      title: '你開始監控你的帳戶',
      description: '雖然數據被洩露，但你的警覺性阻止了進一步的損害。',
      choices: [
        {
          text: '完成旅程',
          risk: 50,
          consequence: 'journey-safe'
        }
      ]
    },
    {
      id: 'journey-cut-short',
      label: '旅程結束',
      title: '你提早回國',
      description: '為了安全起見，你決定結束旅程，提早 1 天回家。',
      choices: []
    },
    {
      id: 'journey-cash',
      label: '第 7 天 - 適應',
      title: '你用現金完成了旅程',
      description: '雖然不夠便利，但用現金反而更安全。旅程在有些狼狽中結束了。',
      choices: []
    },
    {
      id: 'journey-disaster',
      label: '旅程結束',
      title: '你的旅程成為了噩夢',
      description: '帳戶被掏空，你度過了最糟糕的海外旅程。恢復資金需要數個月。',
      choices: []
    },
    {
      id: 'scam-prevented',
      label: '第 7 天 - 安全',
      title: '你和家人都很安全',
      description: '因為家人的警覺，詐騙沒有得逞。這次旅程是個教訓。',
      choices: []
    },
    {
      id: 'recovery-hard',
      label: '旅程結束',
      title: '恢復身份需要數個月',
      description: '身份盜竊的後果遠超預期。未來的幾個月將很艱難。',
      choices: []
    },
    {
      id: 'journey-safe',
      label: '旅程結束',
      title: '你安全完成了整趟旅程！',
      description: '7 天後，你回到家。沒有被駭客攻擊，沒有身份盜竊，沒有天價帳單。你的數據和隱私安全無恙。',
      choices: []
    }
  ]
};

// Game state
let gameState = {
  currentScene: 'start',
  history: [],
  totalRisk: 0,
  choices: []
};

// DOM elements
const sceneLabel = document.getElementById('sceneLabel');
const sceneTitle = document.getElementById('sceneTitle');
const content = document.getElementById('content');
const backButton = document.getElementById('backButton');
const restartButton = document.getElementById('restartButton');

// Initialize game
function init() {
  gameState = {
    currentScene: 'start',
    history: [],
    totalRisk: 0,
    choices: []
  };
  render();
  updateButtons();
}

// Find scene by ID
function getScene(sceneId) {
  return gameData.scenes.find(scene => scene.id === sceneId);
}

// Render current scene
function render() {
  const scene = getScene(gameState.currentScene);
  
  if (!scene) {
    console.error('Scene not found:', gameState.currentScene);
    return;
  }

  // Update scene label and title
  sceneLabel.textContent = scene.label;
  sceneTitle.textContent = scene.title;

  // Clear content
  content.innerHTML = '';

  // Add description
  if (scene.description) {
    const desc = document.createElement('p');
    desc.textContent = scene.description;
    content.appendChild(desc);
  }

  // Add choices
  if (scene.choices && scene.choices.length > 0) {
    const options = document.createElement('div');
    options.className = 'options';

    scene.choices.forEach((choice, index) => {
      const button = document.createElement('button');
      button.className = 'choice';
      button.innerHTML = `
        <b>${index + 1}</b>
        <span>
          <strong>${choice.text}</strong><br>
          <em>風險值: ${choice.risk}</em>
        </span>
        <span style="text-align: right; font-size: 12px; color: var(--muted);">⟶</span>
      `;
      button.addEventListener('click', () => makeChoice(index));
      options.appendChild(button);
    });

    content.appendChild(options);
  } else {
    // Game end screen
    const footer = document.createElement('div');
    footer.style.marginTop = '24px';
    footer.style.display = 'grid';
    footer.style.gap = '12px';

    // Risk summary
    const riskSummary = document.createElement('div');
    riskSummary.className = 'result-grid';
    riskSummary.innerHTML = `
      <div class="risk-number">
        <span>累計風險值</span>
        <strong>${gameState.totalRisk}</strong>
      </div>
      <div class="list-card">
        <h3>你的選擇</h3>
        <ul>
          ${gameState.choices.map(choice => `<li>${choice}</li>`).join('')}
        </ul>
      </div>
    `;
    footer.appendChild(riskSummary);

    // Ending message
    const endingMsg = document.createElement('div');
    endingMsg.className = 'result-copy';
    let message = '';

    if (gameState.totalRisk < 150) {
      message = '<strong>優秀！</strong><br>你對數據隱私有很好的理解。你的旅程安全順利，是一次完美的海外經驗。在未來的旅行中，繼續保持這份警覺！';
    } else if (gameState.totalRisk < 300) {
      message = '<strong>還不錯。</strong><br>你大部分時候做出了正確的選擇，但也犯了一些小錯誤。未來旅行時，更加謹慎地對待免費 WiFi 和個人資訊。';
    } else if (gameState.totalRisk < 450) {
      message = '<strong>需要改進。</strong><br>你在隱私保護上有很多需要學習的地方。這次旅程中，你遇到了一些麻煩。下次旅行前，請更深入了解網路安全。';
    } else {
      message = '<strong>危險！</strong><br>你的每一個選擇都增加了風險。這次旅程成為了一場災難。記住：<strong>免費 WiFi 不是免費的——代價是你的數據</strong>。';
    }

    endingMsg.innerHTML = `<p>${message}</p>`;
    footer.appendChild(endingMsg);

    content.appendChild(footer);
  }
}

// Make a choice
function makeChoice(choiceIndex) {
  const scene = getScene(gameState.currentScene);
  const choice = scene.choices[choiceIndex];

  // Record history
  gameState.history.push({
    scene: gameState.currentScene,
    choice: choice.text,
    risk: choice.risk
  });

  gameState.choices.push(choice.text);
  gameState.totalRisk += choice.risk;

  // Move to next scene
  gameState.currentScene = choice.consequence;
  render();
  updateButtons();
  scrollToTop();
}

// Go back
function goBack() {
  if (gameState.history.length > 0) {
    gameState.history.pop();
    const lastChoice = gameState.history[gameState.history.length - 1];
    
    // Recalculate total risk
    gameState.totalRisk = gameState.history.reduce((sum, h) => sum + h.risk, 0);
    gameState.choices.pop();

    gameState.currentScene = lastChoice ? lastChoice.scene : 'start';
    render();
    updateButtons();
    scrollToTop();
  }
}

// Restart game
function restart() {
  init();
  scrollToTop();
}

// Update button states
function updateButtons() {
  backButton.disabled = gameState.history.length === 0;
  backButton.style.opacity = gameState.history.length === 0 ? '0.5' : '1';
}

// Scroll to top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event listeners
backButton.addEventListener('click', goBack);
restartButton.addEventListener('click', restart);

// Start the game
init();
