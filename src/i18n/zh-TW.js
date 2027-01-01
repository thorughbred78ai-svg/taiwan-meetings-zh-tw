// 非官方台灣繁體中文介面字串。鍵為上游英文原文，僅供介面顯示翻譯；
// 使用者聊天內容、參與者名稱與行事曆活動標題由 observer 跳過（見 index.js），不會被翻譯。
export const zhTW = {
  // 通用 / 品牌
  "Meetings": "會議", "Meeting": "會議", "Close": "關閉", "Settings": "設定",
  "Try again": "再試一次", "Copy": "複製", "Link": "連結", "You": "你",
  "(You)": "（你）", "Someone": "某人", "Guest": "訪客", "Refresh": "重新整理",
  "Loading…": "載入中…", "Updating…": "更新中…", "Connecting…": "連線中…",
  "Reconnecting…": "重新連線中…", "Starting…": "啟動中…", "Joining…": "加入中…",
  "Sign in": "登入", "Sign out": "登出", "Home": "首頁", "Today": "今天",
  "Tomorrow": "明天", "Yesterday": "昨天", "Now": "現在", "Earlier": "稍早",
  "Earlier today": "今天稍早", "Upcoming": "即將開始", "Next up": "下一場",
  "Previous week": "上一週", "Next week": "下一週", "All day": "全天",
  "Repeats": "重複", "Last known": "上次已知", "From Calendar": "來自行事曆",
  "Open Calendar": "開啟行事曆", "Open link": "開啟連結",
  "Toggle theme": "切換主題", "Toggle light/dark theme": "切換淺色／深色主題",
  "Switch to dark theme": "切換為深色主題", "Switch to light theme": "切換為淺色主題",
  "Full screen": "全螢幕", "Exit full screen": "離開全螢幕",
  "More options": "更多選項", "Not available": "無法使用",
  // 首頁
  "Video meetings,": "視訊會議，", "right in your browser.": "直接在瀏覽器中進行。",
  "Start a call in seconds, or create a link to share for later. It all runs in your browser.":
    "幾秒鐘就能開始通話，或建立連結稍後分享。全部都在你的瀏覽器中運行。",
  "New meeting": "新會議", "Start an instant meeting": "開始即時會議",
  "Create a meeting for later": "建立稍後使用的會議",
  "Enter a code or link": "輸入會議代碼或連結",
  "Meeting code or link": "會議代碼或連結", "Join": "加入",
  "Nothing to install": "免安裝", "Links never expire": "連結永不過期",
  "No account needed to join": "加入免帳號",
  "Open Meetings from your Puter desktop to see the day’s meetings from Calendar here.":
    "從 Puter 桌面開啟「會議」，即可在此查看行事曆中今天的會議。",
  "Enter a meeting code or paste a meeting link.": "請輸入會議代碼，或貼上會議連結。",
  "Here’s your meeting link": "這是你的會議連結", "Meeting link": "會議連結",
  "Send this link to people you want to meet with, or drop it in a calendar invite. It never expires. When it’s time, open it to start the meeting — you, or anyone else holding the link, can. Guests who arrive early wait until someone does.":
    "把這個連結傳給想邀請的人，或放進行事曆邀請中。連結永不過期；時間到時開啟它即可開始會議——你或任何持有連結的人都可以開始。提早抵達的訪客會等到有人開始會議。",
  "Copy meeting link": "複製會議連結", "Meeting link copied": "會議連結已複製",
  "Could not open Calendar.": "無法開啟行事曆。",
  "Your meetings": "你的會議", "Loading your meetings": "正在載入你的會議",
  "Meetings from your calendar show up here. Add a Puter Meetings link to an event in Calendar, and it is one click away.":
    "行事曆中的會議會顯示在這裡。把 Puter Meetings 連結加到行事曆活動中，即可一鍵加入。",
  "Couldn’t reach Calendar": "無法連線到行事曆",
  "Your meetings will show here once the Calendar app answers.":
    "行事曆應用程式回應後，你的會議就會顯示在這裡。",
  "Couldn’t update from Calendar": "無法從行事曆更新",
  "Calendar is not available right now": "行事曆目前無法使用",
  "Untitled meeting": "未命名會議", "Starting soon": "即將開始",
  "1 meeting": "1 場會議", "1 guest": "1 位訪客",
  // 加入前 / 等候室
  "Back to home": "返回首頁", "Ready to join?": "準備好加入了嗎？",
  "Ready to start?": "準備好開始了嗎？", "Join now": "立即加入",
  "Start meeting": "開始會議", "Start this meeting": "開始這場會議",
  "You’ll get a reusable link that works every time this meeting runs.":
    "你會取得一個可重複使用的連結，每次這場會議進行時都能用。",
  "Your name": "你的名字", "Please enter your name.": "請輸入你的名字。",
  "Camera is starting…": "鏡頭啟動中…", "Camera is off": "鏡頭已關閉",
  "Waiting for the host": "等待主持人", "Waiting for the host…": "等待主持人中…",
  "The meeting is starting": "會議正在開始", "The meeting is running": "會議進行中",
  "Stop waiting": "停止等待", "Try connecting to the meeting again": "再次嘗試連線到會議",
  "Someone is starting the meeting right now. Connecting you — this usually takes a few seconds.":
    "有人正在開始這場會議，正在為你連線——通常只需要幾秒鐘。",
  "Your network is blocking the connection. Try another network or a phone hotspot, or ask the host to check that guests can use relays.":
    "你的網路封鎖了連線。請改用其他網路或手機熱點，或請主持人確認訪客可以使用中繼服務。",
  "Still trying to get you in. Ask the host to check their connection, or to share the link again.":
    "仍在嘗試讓你加入。請主持人檢查連線，或再次分享連結。",
  "Can’t reach Puter’s connection service — retrying…": "無法連線到 Puter 的連線服務——重試中…",
  "The host is here, but their link is being refreshed. Connecting you — this usually takes a few seconds.":
    "主持人已在會議中，但其連結正在更新。正在為你連線——通常只需要幾秒鐘。",
  "We can’t reach the meeting service right now. Check your connection — you’ll join automatically once it’s back.":
    "目前無法連線到會議服務。請檢查你的連線——服務恢復後會自動加入。",
  "The meeting hasn’t started yet. You’ll join automatically when it starts — or sign in with Puter to start it yourself.":
    "會議尚未開始。會議開始時會自動加入——或登入 Puter 自行開始會議。",
  "The meeting hasn’t started yet. You’ll join automatically when it starts, or you can start it now.":
    "會議尚未開始。會議開始時會自動加入，或你現在就可以開始。",
  "Sign in with Puter to continue": "登入 Puter 以繼續",
  "Could not reach the meeting service to start this meeting. It will be tried again in a moment.":
    "無法連線到會議服務以開始這場會議，稍後會再次嘗試。",
  "The meeting link couldn’t be updated just now. Guests may not find this meeting until it can be.":
    "會議連結目前無法更新。在更新成功前，訪客可能找不到這場會議。",
  "Your browser blocked the Puter window. Allow pop-ups for this site, then try again.":
    "你的瀏覽器封鎖了 Puter 視窗。請允許此網站的彈出式視窗，然後再試一次。",
  "The Puter window closed before we could get you in. Try again.":
    "Puter 視窗在你加入前就關閉了，請再試一次。",
  "You and the host are on different versions of Puter Meetings. Both of you should hard-refresh the page (⌘/Ctrl+Shift+R) and try again with a new meeting link.":
    "你與主持人使用的是不同版本的 Puter Meetings。請雙方都強制重新整理頁面（⌘/Ctrl+Shift+R），並用新的會議連結再試一次。",
  "Can’t reach Puter’s connection service. Check your connection and try again.":
    "無法連線到 Puter 的連線服務。請檢查連線後再試一次。",
  "Connected, but the meeting never answered. Make sure the host still has the meeting open. If this keeps happening, both of you should hard-refresh the page (⌘/Ctrl+Shift+R) to get the latest version.":
    "已連線，但會議一直沒有回應。請確認主持人仍開啟著會議。若持續發生，請雙方都強制重新整理頁面（⌘/Ctrl+Shift+R）以取得最新版本。",
  "Could not reach the meeting. Check the code and try again.":
    "無法連線到會議。請檢查會議代碼後再試一次。",
  "The meeting is unavailable. The host may have left.":
    "會議無法使用，主持人可能已離開。",
  "Puter.js failed to load. Check your connection and reload.":
    "Puter.js 載入失敗。請檢查連線後重新載入。",
  "This meeting was started on an older version — joining may not work from every network.":
    "這場會議是以舊版本開始的——從某些網路加入可能無法運作。",
  "Could not set up a reusable link, so this meeting uses a one-time link.":
    "無法建立可重複使用的連結，因此這場會議改用一次性連結。",
  // 裝置 / 麥克風 / 鏡頭 / 喇叭
  "Microphone": "麥克風", "Camera": "鏡頭", "Speakers": "喇叭",
  "microphone": "麥克風", "camera": "鏡頭",
  "Turn off microphone": "關閉麥克風", "Turn on microphone": "開啟麥克風",
  "Turn off camera": "關閉鏡頭", "Turn on camera": "開啟鏡頭",
  "Turn off microphone (⌘/Ctrl+D)": "關閉麥克風（⌘/Ctrl+D）",
  "Turn on microphone (⌘/Ctrl+D)": "開啟麥克風（⌘/Ctrl+D）",
  "Turn off camera (⌘/Ctrl+E)": "關閉鏡頭（⌘/Ctrl+E）",
  "Turn on camera (⌘/Ctrl+E)": "開啟鏡頭（⌘/Ctrl+E）",
  "Toggle microphone": "切換麥克風", "Toggle camera": "切換鏡頭",
  "Microphone on": "麥克風已開啟", "Muted": "已靜音",
  "Camera and microphone are unavailable. Check browser permissions.":
    "鏡頭與麥克風無法使用，請檢查瀏覽器權限。",
  "Camera unavailable. Check permissions or pick another device.":
    "鏡頭無法使用。請檢查權限，或選擇其他裝置。",
  "Microphone unavailable. Check permissions or pick another device.":
    "麥克風無法使用。請檢查權限，或選擇其他裝置。",
  "Your camera was disconnected.": "你的鏡頭已中斷連線。",
  "Your microphone was disconnected.": "你的麥克風已中斷連線。",
  "Noise suppression": "噪音抑制",
  "Filters out background noise like typing, fans, and traffic":
    "濾除打字、風扇與車流等背景噪音",
  "Noise suppression isn’t available in this browser.": "此瀏覽器不支援噪音抑制。",
  "Keyboard shortcuts": "鍵盤快速鍵", "Close panels and menus": "關閉面板與選單",
  // 會議中控制
  "Leave call": "離開通話", "Meeting details": "會議詳細資訊",
  "People": "參與者", "In-call messages": "通話中訊息",
  "Present now": "立即分享畫面", "Stop presenting": "停止分享畫面",
  "Presenting": "分享畫面中", "Your presentation": "你的分享畫面",
  "You’re sharing your screen": "你正在分享畫面",
  "Your preview is hidden to prevent mirroring.": "為避免鏡像無限延伸，已隱藏你的預覽。",
  "Screen sharing failed.": "分享畫面失敗。",
  "Screen sharing was cancelled.": "已取消分享畫面。",
  "Raise hand": "舉手", "Lower hand": "放下手", "Hand raised": "已舉手",
  "Reactions": "表情反應", "Send a reaction": "傳送表情反應",
  "Picture-in-picture": "子母畫面", "Exit picture-in-picture": "離開子母畫面",
  "Picture-in-picture isn’t available right now.": "子母畫面目前無法使用。",
  "This browser has no picture-in-picture.": "此瀏覽器不支援子母畫面。",
  "The picture-in-picture page did not load.": "子母畫面頁面載入失敗。",
  "Turn on a camera or present to float the meeting.":
    "請開啟鏡頭或分享畫面，才能讓會議浮動顯示。",
  "Back to the meeting": "返回會議", "Back to the meeting tab": "返回會議分頁",
  "Pin to screen": "釘選到畫面", "Unpin": "取消釘選",
  "Speaking": "發言中", "Connection lost": "連線中斷",
  "The host left the meeting. Finding a new host…": "主持人已離開會議，正在尋找新主持人…",
  "Your meeting is ready. Share the link to invite others.":
    "你的會議已準備好，分享連結邀請其他人加入。",
  "Copy failed. Select the link in Meeting details to copy it.":
    "複製失敗。請在「會議詳細資訊」中選取連結再複製。",
  // 面板：詳細資訊 / 參與者 / 聊天
  "Close panel": "關閉面板", "Joining info": "加入資訊",
  "Copy joining link": "複製加入連結", "Meeting code": "會議代碼",
  "Copy meeting code": "複製會議代碼", "Meeting code copied": "會議代碼已複製",
  "Share this link with people you want in the meeting. It never changes, so anyone with it can join whenever this meeting is running, today or next week.":
    "把這個連結分享給想邀請加入會議的人。連結不會改變，持有者可在這場會議進行時隨時加入，不論是今天或下週。",
  "Share this link with people you want in the meeting. Anyone with the link can ask to join while the meeting is running.":
    "把這個連結分享給想邀請加入會議的人。會議進行期間，任何持有連結的人都可以要求加入。",
  "Working": "運作正常", "Refreshing…": "更新中…",
  "Anyone who opens the link reaches this meeting.": "任何開啟此連結的人都會進入這場會議。",
  "The link is being updated. Anyone opening it right now will be in shortly.":
    "連結正在更新，現在開啟的人稍後即可加入。",
  "In use by another meeting": "正被另一場會議使用",
  "Someone else started a meeting on this link at the same time, and the link points at theirs. New participants will land there; this meeting carries on for everyone in it.":
    "有人同時用這個連結開始了另一場會議，連結指向對方的會議。新參與者會進入那場會議；這場會議仍會為目前所有參與者繼續進行。",
  "Can’t be updated": "無法更新",
  "The link couldn’t be updated just now. New participants may not find this meeting until it can be — if someone is stuck, ask them to reopen the link in a moment.":
    "連結目前無法更新。在更新成功前，新參與者可能找不到這場會議——若有人卡住，請他們稍後重新開啟連結。",
  "No messages yet": "尚無訊息", "New messages": "新訊息",
  "Messages can only be seen by people in the call and are deleted when the call ends.":
    "訊息只有通話中的參與者看得到，通話結束後就會刪除。",
  "Messages are only visible to people in the call right now and are deleted when the call ends.":
    "訊息只有目前通話中的參與者看得到，通話結束後就會刪除。",
  "Send a message to everyone": "傳訊息給所有人", "Chat message": "聊天訊息",
  "Send message": "傳送訊息",
  "Copy failed. Select the text manually.": "複製失敗，請手動選取文字。",
  // 背景效果
  "Change background": "更換背景", "Background options": "背景選項",
  "Camera is off. Effects apply when it’s back on": "鏡頭已關閉，重新開啟後效果才會套用",
  "No effect": "無效果", "Slight blur": "輕微模糊", "Blur": "模糊",
  "Background blur": "背景模糊", "No background effect": "無背景效果",
  "Background image": "背景圖片", "Your background": "你的背景",
  "Your image": "你的圖片", "Add image": "新增圖片", "Replace image": "更換圖片",
  "Upload an image": "上傳圖片",
  "Couldn’t read that image. Try a different file.": "無法讀取該圖片，請改用其他檔案。",
  "Background effects aren’t available in this browser.": "此瀏覽器不支援背景效果。",
  "That background image couldn’t be loaded.": "無法載入該背景圖片。",
  "Forest": "森林", "Lake": "湖畔", "Garden": "花園", "Underwater": "水下",
  "Skyline": "城市天際線", "Office": "辦公室", "Library": "圖書館",
  "Café": "咖啡廳", "Living room": "客廳", "Shapes": "幾何圖形",
  // 暱稱 / 帳號
  "Nickname": "暱稱", "Save nickname": "儲存暱稱", "Nickname saved": "暱稱已儲存",
  "Shown to everyone in your meeting and remembered for future meetings.":
    "會顯示給會議中的所有人，並記住供日後會議使用。",
  "Loading profile picture": "正在載入個人檔案圖片",
  // 離開 / 結束
  "You left the meeting": "你已離開會議", "The meeting has ended": "會議已結束",
  "Everyone has left, so the meeting is over.": "所有人都已離開，會議結束。",
  "Everyone has left, so the meeting is over. The link still works, so anyone holding it can start the meeting again.":
    "所有人都已離開，會議結束。連結仍可使用，任何持有者都可以再次開始會議。",
  "Rejoin": "重新加入", "Restart meeting": "重新開始會議",
  "Start a new meeting": "開始新會議", "Return to home screen": "返回首頁",
  "Your meeting link is working again.": "你的會議連結已恢復正常。",
  "Someone else started a meeting on this link at the same time. New participants will join theirs; this meeting carries on for everyone in it.":
    "有人同時用這個連結開始了另一場會議。新參與者會加入那場會議；這場會議仍會為目前所有參與者繼續進行。",
  "Guests without a Puter account may not be able to connect until Puter can be reached again.":
    "在重新連線到 Puter 之前，沒有 Puter 帳號的訪客可能無法連線。",
  "Puter can be reached again — guests without an account can connect.":
    "已重新連線到 Puter——沒有帳號的訪客可以連線了。",
  "The meeting link couldn’t be updated just now. New participants may not find this meeting until it can be.":
    "會議連結目前無法更新。在更新成功前，新參與者可能找不到這場會議。",
  "The meeting continued under a new host while you were disconnected. New participants will join them.":
    "你中斷連線期間，會議已由新主持人繼續進行。新參與者會加入他們。",
  "The meeting continued under a new host while you were disconnected — you’ve rejoined it.":
    "你中斷連線期間，會議已由新主持人繼續進行——你已重新加入。",
  "Someone else started this meeting at the same time — you’ve joined them.":
    "有人同時開始了這場會議——你已加入他們。",
};
