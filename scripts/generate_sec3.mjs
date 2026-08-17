import fs from 'fs';
import { parseSectionText } from './parser_helper.mjs';

// Section 3: 系統軟體使用 (Pages 43 to 56, Questions 1 to 184)
const rawSec3 = `
1. (2) 在 Windows 作業系統的「控制台」中，印表機設定應該是在？ ①系統及安全性 ②硬體和音效 ③網路和網際網路 ④外觀及個人化 。
2. (1) 在 Windows 作業系統中，有關「裝置管理員」之敘述，下列何者錯誤？ ①可以顯示所安裝的軟體 ②如果某種硬體的圖示上有一個叉號，則代表該硬體不正確 ③如果硬體圖示上有一個帶有圓圈的驚嘆號，則代表該硬體有故障 ④可以更新硬體的驅動程式 。
3. (4) 在 Windows 作業系統中，有關「檔案副檔名」之敘述，下列何者不正確？ ①組態設定值檔案的副檔名為.INI ②系統檔案的副檔名為.SYS ③輔助說明檔案的副檔名為.HLP ④驅動程式檔案的副檔名為.DDL 。
4. (1) 在 Windows 作業系統中，想要變更貨幣符號表示方式，應該是在「控制台」中的哪個選項變更？ ①時鐘和區域 ②外觀及個人化 ③硬體和音效 ④系統及安全性 。
5. (2) 在 Windows 作業系統的「裝置管理員」，若某裝置出現三角黃底驚嘆號的圖示，下列何者處理無法排除此異常？ ①按滑鼠右鍵，選擇"解除安裝" ②重新開機 ③若是 USB 藍芽裝置，將 USB 藍芽接收器拔下來，再重新接上電腦 ④重新安裝驅動程式 。
6. (3) 在 Windows 作業系統中，關於「將電腦設定為多使用者使用」之敘述，下列何者錯誤？ ①可以對不同使用者顯示不同的「我的最愛」資料夾中的項目 ②可以將本機電腦上的印表機分享給其他使用者 ③對於共用的資料夾，則只能以唯讀方式使用該資料夾 ④允許其他使用者從遠端電腦管理本機電腦的檔案和印表機 。
7. (1) 在 Windows 作業系統的「工作排程器」中，設定「安排的工作」，下列敘述何者錯誤？ ①工作可以安排在關機時同時執行 ②工作可以安排在每天、每星期、每月的固定時刻執行 ③工作可以安排在電腦啟動或空閒時執行 ④提供檢視安排工作執行情形的記錄檔 。
8. (4) 在 Windows 作業系統中，如果容易發生系統資源不足，下列何者無法改善這種現象？ ①降低色彩顯示模式 ②增加記憶體 ③增加硬碟空間 ④選用電源選項中的「省電計畫」 。
9. (2) 在 Windows 作業系統中，關於「尋找」功能，下列敘述何者錯誤？ ①可以尋找特定資料夾 ②可以尋找網際網路上的社群好友 ③可以依電腦名稱尋找特定電腦 ④可以尋找通訊錄中的特定人員 。
10. (3) 在 Windows 作業系統中，如果要依條件尋找檔案，下列敘述何者錯誤？ ①可以依日期尋找 ②可以依檔案大小尋找 ③可以依檔案屬性尋找 ④可以依檔案類型尋找 。
11. (2) 下列何者是一種使用者可自行訂閱、下載及發布的網路廣播技術？ ①RTSP ②Podcast ③Flv ④RTP 。
12. (1) 在 Windows 作業系統中，用來搜尋硬碟，並列出可以安全刪除的暫時檔、Internet 快取檔與不必要的程式檔，以協助釋放硬碟空間，應該執行下列哪一個程式？ ①磁碟清理 ②磁碟掃描工具 ③磁碟壓縮工具 ④磁碟重組程式 。
13. (2) 關於 Windows 作業系統中 BitLocker 之敘述，下列何者錯誤？ ①可以針對磁碟機加密 ②可以針對檔案加密 ③可以針對隨身碟加密 ④Windows10Professional 版就有提供此功能 。
14. (3) 在 Windows 作業系統中，如果按一次 Ctrl+Alt+Del，會發生下列何種狀況？ ①重新開機 ②關機 ③出現「鎖定」、「切換使用者」、「登出」、「工作管理員」等 ④出現工作管理員視窗 。
15. (1) 在 Windows 作業系統中，用來偵測本端主機和遠端主機間的網路是否為連通狀態，可以使用下列哪一個指令？ ①ping ②ipconfig ③telnet ④route 。
16. (4) 在 Windows 作業系統中，要查詢本機電腦在網路上的 TCP/IP 組態設定值，應使用下列哪一個指令？ ①ping ②route ③telnet ④ipconfig 。
17. (1) 在 Windows 作業系統中，通常觀察光碟片中檔案的屬性，必具備以下哪一種屬性？ ①唯讀 ②保存 ③隱藏 ④系統 。
18. (4) 在 Windows 作業系統中，如果檔案是屬於系統檔案，則該檔案的預設屬性，下列何者不正確？ ①系統 ②唯讀 ③隱藏 ④保留 。
19. (4) 關於 Windows 作業系統的動態磚管理之敘述，下列何者錯誤？ ①動態磚大小可分為大寬中小四種大小 ②動態磚可以依據自己需求群組化，並自訂群組名稱 ③動態磚可以以名稱與副檔名排序 ④動態磚位置無法搬移 。
20. (3) 在 Windows 作業系統中，關於「螢幕解析度」之敘述，下列何者錯誤？ ①解析度的設定值和電腦所插的顯示卡有關 ②設定解析度愈高，則螢幕上的物件愈小 ③解析度 640X480，後一個數值 480 是指水平方向的像素個數 ④設定解析度愈小，則螢幕上的物件愈少 。
21. (3) 在 Windows 作業系統中，如果要對不同使用者設定個人化的項目，下列何者不在設定範圍？ ①桌面資料夾 ②「我的最愛」資料夾 ③所顯示的字型 ④「文件」資料夾 。
22. (1) 在 Windows 作業系統中，最簡單的動態磚管理是於動態磚上按滑鼠右鍵出現的選單，下列何者不是選單中會出現的選項？ ①移動動態磚 ②調整大小 ③解除安裝 ④關閉動態磚 。
23. (2) 在 Windows 作業系統中，如果要針對不同使用者設定個人化的項目，可在「控制台」的哪一個項目中設定？ ①網路 ②外觀及個人化 ③密碼 ④資料夾選項 。
24. (4) 下列何者是 Windows 專業版作業系統直接支援的虛擬機系統？ ①VMWare ②Xen ③VBox ④Hyper-V 。
25. (1) 在 Windows 作業系統中，如果想要切換使用中的應用軟體，可以使用下列哪一個按鍵？ ①Alt+Tab ②Shift+Alt ③Ctrl+Alt ④Ctrl+Shift 。
26. (2) 在 Windows 專業版作業系統啟動虛擬機前，必須啟動 BIOS 中何項方可使用 Hyper-V 虛擬機？ ①ECP DMA Select ②Intel VT（Virtualization Technology） ③Processor Core Disable ④HW Prefetcher 。
27. (3) RPM 是 RedHat 所提出的檔案包裝規格，對於一個名稱為 rpptfoes-8.1-1.1.1.noarch.rpm 的 RPM 檔案，下列敘述何者正確？ ①是 PowerPC 系統專用 ②是 64 位元主機專用安裝檔 ③不限特定主機皆可安裝 ④是 Intel 相容指令集專用 。
28. (4) 在 Windows 作業系統中，有關系統的日期與時間之敘述，下列何者正確？ ①每次開機要重新設定 ②當機後才要重新設定 ③只能使用人工修正日期時間 ④內定網際網路時間與 time.windows.com 同步處理 。
29. (2) 在 Windows 作業系統中，如果要設定電腦在連續 15 分鐘未被使用時，會自動進入睡眠模式，應該在何處設定？ ①硬體和音效 ②系統 ③外觀及個人化 ④使用者帳戶和家庭安全 。
30. (2) 在 Windows 作業系統中，要對 Registry 進行本機或遠端編輯，應使用下列哪一種軟體？ ①系統原則編輯程式 ②登錄編輯程式 ③系統資源程式 ④資源監視程式 。
31. (2) 在 Windows 作業系統中，如果執行「命令提示字元」後，要關閉、並回到 Windows 中，則應輸入下列哪一個指令？ ①stop ②exit ③windows ④end 。
32. (2) 在 Windows 作業系統中，若覺得電腦的執行效率不理想，想追蹤哪個地方出了問題，可以使用下列何者作為偵錯的監視器？ ①硬體監視器 ②工作管理員 ③磁碟監視器 ④資源監視器 。
33. (3) 在 Windows 作業系統中，如果要使您的電腦具備「隨插即用」的功能，電腦必須使用「隨插即用」的哪一個元件去設定？ ①ROM ②RAM ③BIOS ④CPU 。
34. (1) 下列何者不是 Windows 專業版支援 Hyper-V 3.0 R2 虛擬機系統的虛擬機映像檔？ ①v2v ②vhd ③vhdx ④vdi 。
35. (3) 在 Windows 作業系統中，如果要設定一個使用者帳戶可以改變檔案內容及刪除檔案，則應由下列何者中設定？ ①使用者網域 ②使用者群組 ③使用者權限 ④使用者權利原則 。
36. (1) 在 Windows 作業系統中，在設定使用者帳戶的使用權限時，如果要設定使用者可以查看檔案內容、執行程式、改變檔案的內容、刪除檔案、改變檔案使用權限及變更所有權，應設定為下列哪一種權限？ ①完全控制 ②不允許存取 ③變更 ④讀取 。
37. (3) 在 Windows 作業系統中，在設定使用者帳戶的使用權限時，如果要設定使用者可以查看檔案內容、執行程式、改變檔案的內容、刪除檔案，但無法改變檔案使用權限及變更所有權，應設定為下列哪一種權限？ ①完全控制 ②不允許存取 ③變更 ④讀取 。
38. (3) 在 Windows 作業系統中，如果在使用 TCP/IP 通訊協定時，要動態管理 IP 位址，則應架設下列哪一種系統？ ①視窗網際網路名稱服務 WINS（Windows Internet Name Service） ②網域名稱伺服器 DNS（Domain Name Server） ③動態主機配置協定 DHCP（DynamicHost Configuration Protocol） ④應用伺服器（Application Server） 。
39. (4) 在 Windows 作業系統中，下列哪一種系統負責整個網域中所有帳號和資源的管理中心？ ①動態主機配置協定 DHCP（Dynamic Host Configuration Protocol） ②網域名稱伺服器 DNS（Domain Name Server） ③網域備份控制站 BDC（Backup Domain Controller） ④網域主控制站 PDC（Primary Domain Controller） 。
40. (1) Android 開發工具不支援下列哪一個作業系統？ ①FreeBSD ②Linux ③Windows ④macOS 。
41. (2) 下列何者是 Google 所提供的 Android 開發工具？ ①Android Programming Editor ②Android Development Toolkit ③Android Programming Toolkit ④Android Development Editor 。
42. (2) 在 Unix 作業系統中，如果想要更改某一個檔案的名稱，可以使用下列哪一個命令？ ①rm ②mv ③more ④ls 。
43. (1) 在 Unix 作業系統中，如果想要刪除某一個檔案，可以使用下列哪一個命令？ ①rm ②mv ③del ④erase 。
44. (1) 在 Unix 作業系統中，欲列出目前已 LOGIN 系統的使用者，可使用下列哪一個指令？ ①who ②ls ③pwd ④mv 。
45. (1) 在 Unix 作業系統中，想要列出所有檔案（包括隱藏檔），應使用下列哪一個命令？ ①ls -a ②DIR/a ③ls -1 ④ls -c 。
46. (1) 在 Unix 作業系統中，想要搜尋某個或多個指定的檔案，可使用下列哪一個指令？ ①find ②DIR ③more ④cp 。
47. (2) 在 Unix 作業系統中，如果想要瀏覽某一文書檔的內容，可以使用下列哪一個命令？ ①type ②more ③dir ④ls 。
48. (1) 在 Linux 作業系統中，下列哪一個指令可列出目錄的內容？ ①ls ②pwd ③cp ④ln 。
49. (2) 關於「Linux 作業系統」之敘述，下列何者錯誤？ ①Linux 作業系統與 UNIX 作業系統相容 ②不支援 TCP/IP 通訊協定 ③Linux 作業系統有提供免費的原始程式碼 ④可以在 IBM-PC 及相容的個人電腦上被安裝並執行 。
50. (4) 在 Linux 作業系統中，下列哪一個指令可新增使用帳號？ ①passwd ②su ③pwd ④adduser 。
51. (1) 在 Linux 作業系統中，下列哪一個指令可顯示網路介面的情形？ ①ifconfig ②dmesg ③hostname ④cat 。
52. (4) 當開啟電腦後，將作業系統載入記憶體中的是下列何者？ ①組譯程式（Assembler） ②編譯程式（Compiler） ③使用者開發程式（User Developed Program） ④啟動程式（Initial Program Loader） 。
53. (1) 關於「作業系統」之敘述，下列何者錯誤？ ①作業系統通常燒錄在主機板中 ②作業系統也是一套程式 ③作業系統的目的在於讓使用者可以更有效的使用計算機系統 ④使用者可以透過作業系統執行低階的操作 。
54. (2) 在系統軟體中，透過下列何種技術可以使用軟體與記憶體來提供快速的儲存裝置？ ①抽取式硬碟（Removable Disk） ②虛擬磁碟機（Virtual Disk） ③延伸記憶體（Extended Memory） ④虛擬記憶體（Virtual Memory） 。
55. (4) Open Office 套裝軟體的「 Impress 簡報軟體」存檔的預設副檔名為何？ ①.ppt ②.txt ③.sxw ④.odp 。
56. (3) 下列何者不是作業系統的功能？ ①輸出/入裝置的管理 ②處理的管理 ③輸入法的管理 ④記憶體的管理 。
57. (3) 銀行的每半年一次的計息工作，適合使用下列哪一種作業式？ ①即時處理作業 ②交談式處理作業 ③批次處理作業 ④平行式處理作業 。
58. (1) 同時處理多個使用者的要求，但每個使用者輪流分配到 CPU 一小部分時間，這種處理作業是屬於下列何項？ ①分時處理作業 ②平式處理作業 ③分散式處理作業 ④批次處理作業 。
59. (4) 依照磁碟的結構，各種單元所佔的空間大小，下列何者正確？ ①磁軌＞磁柱＞磁區＞叢集 ②磁柱＞叢集＞磁軌＞磁區 ③叢集＞磁柱＞磁軌＞磁區 ④磁柱＞磁軌＞叢集＞磁區 。
60. (2) 硬碟結構中的系統區，檔案的真實位置被完整記錄在下列哪一區中？ ①硬碟分割區 ②檔案配置區 ③根目錄區 ④啟動區 。
61. (4) 有一部電腦作為伺服器，扮演中央控制的角色，伺服器負責管理與控制所有的通訊動作的網路拓樸邏輯，這是下列哪一種網路架構？ ①環狀（Ring）架構 ②網狀（Netware）架構 ③匯流排（Bus）架構 ④星狀（Star）架構 。
62. (1) 下列何者是將所有電腦經由一條主幹線連接起來的網路拓樸邏輯？ ①匯流排（Bus）架構 ②星狀（Star）架構 ③環狀（Ring）架構 ④網狀（Netware）架構 。
63. (3) 由內、外兩層導體和一層絕緣材料所組成，最外層再包裹著保護的外皮，這是下列哪一種傳輸媒介？ ①光纖 ②雙絞線 ③同軸電纜 ④單芯線 。
64. (2) 作為信號放大與整波之用，只管網路的電氣部分，對於所傳輸的資料並不在意，只要在線上傳輸的訊號皆會被放大，並送往另一個區段的是下列哪一種裝置？ ①集線器（HUB） ②訊號增益器（Repeater） ③橋接器（Bridge） ④路由器（Router） 。
65. (1) 用來管理網路設備的最小單位，可以將網路設備集中管理，避免有問題的區段影響整個網路運作的是下列哪一種裝置？ ①集線器（HUB） ②訊號增益器（Repeater） ③橋接器（Bridge） ④路由器（Router） 。
66. (3) 下列哪一種裝置可以讓二個相同類型的網路互相通訊？ ①集線器（HUB） ②訊號增益器（Repeater） ③橋接器（Bridge） ④路由器（Router） 。
67. (4) 下列哪一種裝置可以建立路徑選擇表，以記錄相關網路工作站的位址，幫助子網路內的封包以最有效率的方式選擇路徑？ ①集線器（HUB） ②訊號增益器（Repeater） ③橋接器（Bridge） ④路由器（Router） 。
68. (4) 下列何者不屬於區域網路標準？ ①Ethernet ②Token Ring ③ARCnet ④Seednet 。
69. (1) 關於電子郵件（Email）之敘述，下列何者錯誤？ ①郵件一經寄出，即使郵件伺服器有問題，也不會被退信 ②可以一次將一封郵件同時發送給多個收件者 ③寄件伺服器可以是任一部郵件伺服器，收件伺服器必須是郵件帳號所屬的伺服器 ④寄送郵件是指將郵件寄至收件者所屬的伺服器而非電腦中 。
70. (3) 關於 HTML 之敘述，下列何者錯誤？ ①HTML 檔中的指令是在文件中插入標註 ②HTML 檔是以標準文字檔格式儲存 ③HTML 檔是供新聞群組 news 使用的 ④HTML 檔可供 client 端瀏覽器使用顯示網頁之用 。
71. (1) 關於 WWW 之敘述，下列何者錯誤？ ①無法顯示本機中資料夾的網頁 ②可以顯示多媒體資訊 ③在超連結點上按一下滑鼠左鍵，可以連結到別的網頁 ④在 WWW 網頁上所顯示的內容，是使用 HTML 檔案格式 。
72. (3) 下列哪一項與網際網路 Web 程式設計無關？ ①超文件標示語言 HTML（HyperText Markup Language） ②可擴展標示語言 XML（Extensible Markup Language） ③資料操作語言 DML（Data Manipulation Language） ④標準通用標示語言 SGML（Standard Generalized Markup Language） 。
73. (4) 已知「ANSI-SPARC Architecture for DataBases」為一種資料庫管理系統 DBMS，下列哪一層不是該資料庫所制定的資料庫系統架構層？ ①外部層（External Level） ②概念層（Conceptual Level） ③內部層（Internal Level） ④實體層（Physical Level） 。
74. (1) 有關 SQL 之敘述，下列何者不是其可表達的語言？ ①資料迴圈語言 DLL（Data Loop Language） ②資料控制語言 DCL（Data Control Language） ③資料操作語言 DML（Data Manipulation Language） ④資料定義語言 DDL（Data Definition Language） 。
75. (2) 已知「某校的某一系內有多名教授，其中每一位教授可教多門課程，且每一門課程也可由多名教授授課」，則在「資料庫管理系統」中，上述「教授與課程之間的對應關係」應屬於下列哪一種關係？ ①一對一 ②多對多 ③一對多 ④多對一 。
76. (1) 在 Windows 作業系統中，其「相片」的功能為何？ ①檢視、編輯、組織與共用您的圖片及視訊 ②使用視訊、數位圖片以及音樂製作您的電影 ③存放電子郵件地址和其他關於人與機構的資訊 ④控制這部電腦的圖形硬體功能 。
77. (1) 在 Windows 作業系統中，其「控制台」中「Windows Defender 防火牆」的功能為何？ ①設定防火牆安全選項，保護電腦不受駭客及惡意軟體的侵害 ②變更此電腦的主題設定 ③掃描您的電腦是否有垃圾軟體、排程掃描，並且取得最新的垃圾軟體定義 ④為共用這部電腦的人變更使用者帳戶設定和密碼 。
78. (2) 在 Windows 作業系統中，「Windows Update」的功能為何？ ①Windows 版本升級 ②檢查是否有軟體及驅動程式更新、選擇自動更新設定，或是檢視已安裝的更新 ③解除安裝或變更您電腦上的程式 ④變更搜尋時 Windows 建立檔案索引的方式 。
79. (2) 在 Windows 作業系統中，「效能監視器」的功能為何？ ①檢視關於您電腦的詳細資料，以及變更硬體、效能及遠端連線的設定 ②即時或從紀錄檔檢視效能資料 ③便利和經濟的 Windows 升級 ④檢視和更新硬體的設定及驅動程式軟體 。
80. (3) 在 Windows 作業系統中，檢閱問題報告的功能為何？ ①備份並還原您的檔案和系統設定 ②取得有關您電腦的速度及效能的詳細資料，如果有任何解決方案能解決效能問題，Windows 就會通知您 ③檢查線上是否有軟體問題的解決方案、選擇報告設定，並且查看電腦的問題報告 ④檢視關於您電腦的詳細資料，以及變更硬體、效能及遠端連線的設定 。
81. (3) 在 Windows 作業系統中，Windows 安全性的功能為何？ ①備份並還原您的檔案和系統設定 ②檢查線上是否有軟體問題的解決方案、選擇報告設定，並且查看電腦的問題報告 ③檢視及管理裝置安全性和健康狀況的中心 ④設定防火牆安全選項，保護電腦不受駭客及惡意軟體的侵害 。
82. (1) 在 Windows 作業系統中，預設應用程式的功能為何？ ①選擇要讓 Windows 使用哪些程式來瀏覽網頁、編輯照片、傳送電子郵件及播放音樂 ②檢查是否有軟體及驅動程式更新、選擇自動更新設定，或是檢視已安裝的更新 ③同步處理您的電腦與其他電腦、裝置及網路資料夾之間的資訊 ④設定您的電腦，以加入像是 Windows 會議空間這類活動 。
83. (3) 在 Windows 作業系統中，其「控制台」中何者具備「變更佈景主題」的功能？ ①裝置管理員 ②Tablet PC 設定 ③個人化 ④使用者帳戶 。
84. (4) 在 Windows 作業系統中，何者具備變更搜尋時 Windows 建立檔案索引的功能？ ①預設程式 ②資料夾選項 ③程式和功能 ④索引選項 。
85. (2) 在 Windows 作業系統中，下列何者具備檢視和更新硬體的設定及驅動程式軟體的功能？ ①新增硬體 ②裝置管理員 ③Windows Defender ④程式和功能 。
86. (2) 在 Windows 作業系統中，下列何者可以解除安裝或變更您電腦上的程式？ ①預設程式 ②程式和功能 ③系統 ④系統管理工具 。
87. (1) 在 Linux 作業系統中，下列何者可用來查看路由表（Routing table）？ ①route ②netstate-n ③netstate ④view 。
88. (3) 在 Linux 作業系統中，當 DHCP Server 架設完成後，只用 /etc/rc.d/init.d/dhcpd start 啟動，若系統重新開機，下列何者為 DHCP Server 的狀態？ ①Runlevel 3 為啟動，Runlevel 5 為停止 ②Runlevel 3 為停止，Runlevel 5 為啟動 ③停止 ④啟動 。
89. (2) 在 Linux 作業系統中，TCP/IP 的埠號（port）22 為何服務所使用？ ①Telnet Server ②SSH Server ③SMTP Server ④FTP Server 。
90. (4) 在 Linux 作業系統中，要檢查本端與遠端機器間的路徑，可使用下列哪一個命令？ ①/sbin/route ②/bin/ping ③/usr/sbin/tracert ④/usr/sbin/traceroute 。
91. (2) 在 Linux 作業系統中，想知道哪些有效網路介面可用時，應使用下列哪一個命令？ ①netcfg ②ifconfig ③cat /net.status ④netstate -r 。
92. (3) 在 Linux 作業系統中，下列何者可將路徑加入 Linux 的路由表中？ ①netstat ②net ③route ④addroute 。
93. (3) 在 Linux 作業系統中，架設 NFS Server 的用途為何？ ①動態分配 IP ②作為時間伺服器 ③檔案分享給 Linux/Unix/BSD 用戶 ④檔案分享給 Windows 用戶 。
94. (4) 在 Linux 作業系統中，NFS 是透過何種協定來存取遠端主機的檔案？ ①MMS ②SMB ③Appletalk ④RPC 。
95. (2) 在 Linux 作業系統中，Samba 的各種安全等級中，何者不需檢驗帳號密碼？ ①user ②share ③server ④domain 。
96. (2) 在 Linux 作業系統中，欲把 Samba Server 加入 Windows 網域中，應採哪種安全等級？ ①share ②domain ③server ④user 。
97. (3) 在 Linux 作業系統中，下列何者為 bind 的工作環境設定檔？ ①named.local ②localhost.zone ③named.conf ④named.ca 。
98. (4) 在 Linux 作業系統中，欲建置郵件伺服器時，何者不是硬體應考量的條件？ ①RAM 容量 ②CPU 速度 ③硬碟的效能 ④螢幕解析度 。
99. (1) 在 Linux 作業系統中，Apache 啟用 SSL 加密傳輸協定 https 時，所佔用的 port 為何？ ①443 ②22 ③80 ④143 。
100. (4) 在 Linux 作業系統中，下列哪種伺服器可加速 web 伺服器的服務？ ①DHCP ②NTP ③NNTP ④squid 。
101. (2) 在 Linux 作業系統中，欲新增群組的指令為何？ ①addgroups ②groupadd ③addgrp ④grpadd 。
102. (4) 在網域名稱系統中，關於「反向解析」，下列敘述何者正確？ ①由 IP 查 DNS Server ②由名稱查 DNS Server ③由名稱查 IP ④由 IP 查名稱 。
103. (3) 在 ISO 的 OSI 模型中，下列何者的任務是精確、可靠執行調節來源到目的地的資訊流？ ①網路層（Network Layer） ②會談層（Section Layer） ③傳輸層（Transport Layer） ④展示層（Presentation Layer） 。
104. (3) 對於 Linux 作業系統而言，下列敘述何者錯誤？ ①具視窗圖形界面 ②多重開機管理功能 ③單人多工系統 ④具網路能力 。
105. (2) 在 Linux 作業系統中，如對某指令的功能不太清楚，可以使用下列何種指令查詢？ ①ls ②man ③chmod ④find 。
106. (4) 在 Linux 作業系統中，對於目錄之敘述，下列何者錯誤？ ①「.」表示目前目錄 ②「..」表示上一層目錄 ③「/」表示系統根目錄 ④「~」表示管理者目錄 。
107. (3) 下列何種協定可配合 DNS 及 Active Directory 在 IP 網路上使用，讓使用者免於指定及追蹤靜態的 IP 位址？ ①BOOTP ②TCP/IP ③DHCP ④PPP 。
108. (3) 管理 Windows 用戶端時，最好不要使用何種類型檔案，因為它會導致一些意料之外，且無法改變的登錄設定？ ①.exe ②.ini ③.adm ④.tmp 。
109. (4) 下列何種語言是用於包含結構資訊的文件的非標準化標示語言，並提供了一種定義標示以及它們之間結構關係的工具？ ①ASP ②C++ ③VB ④XML 。
110. (3) 為解決日益增加的網路人口 IP 分配不足的問題，推行使用下列何種技術？ ①IPv2 ②IPv4 ③IPv6 ④IPv8 。
111. (2) 在 UNIX 系統中，欲對檔案建立捷徑，可使用下列何種指令？ ①ls ②ln ③cat ④rm 。
112. (1) 有關「TCP 協定」之敘述，下列何者正確？ ①TCP 是連接導向（Connection-Oriented）的協定，會進行資料的分割、重組及確認 ②TCP 是非連接導向（Connectionless）的協定，會進行資料的分割與重組，但不需要進行確認 ③TCP 是新版本 UDP 協定 ④TCP 只用於 Web 瀏覽器上 。
113. (2) 下列哪一種協定負責維護網際網路（Internet）的路由表（Routing Table）？ ①TCP ②IP ③ICMP ④UDP 。
114. (4) 下列何者為 TCP/IP 協定中 ARP（Address Resolution Protocol）的主要功能？ ①負責路由表（Routing Table）的維護 ②負責路由器（Router）的交通控制 ③負責將主機名稱（Host Name）解析為 IP 位址 ④負責將 IP 位址解析為硬體位址（MAC Address） 。
115. (3) 有關「IPv4 位址類別（Class）」之敘述，下列何者正確？ ①Class A 和 Class B 用於擁有電腦數量較少的公司中；Class C 則用於擁有數千部電腦的大公司 ②InterNIC 只負責指派 Class A，其餘類別則由各國政府負責 ③Class A 使用第一個 octet 為網路 ID，Class B 使用前二個 octet 為網路 ID，Class C 使用前三個 octet 為網路 ID ④Class A 使用前三個 octet 為網路 ID，Class B 使用前二個 octet 為網路 ID，Class C 使用第一個 octet 為網路 ID 。
116. (4) 有關「子網路遮罩（Subnet Mask）功能」之敘述，下列何者正確？ ①路由器決定框架（Frame）最佳傳送路徑的唯一依據 ②僅用於有路由器（Router）存在的區域網路中 ③遮掉網路 ID，以做為主機（Host）位址 ④遮掉主機（Host）ID，以做為網路位址 。
117. (1) 在 WindowsServer 中，下列哪一項服務可以讓電腦自動取得 IP 位址？ ①DHCP ②WINS ③IPConfig ④PING 。
118. (3) 下列哪一項服務可以將 www.facebook.com 轉譯為 IP 位址？ ①WINS ②DHCP ③DNS ④LMHOSTS 。
119. (4) 下列何種設備可以切割網路，以限制網路封包傳送，並提升傳送效率？ ①集線器（Hub） ②訊號增強器（Repeater） ③無線基地台（Access Point） ④橋接器（Bridge） 。
120. (3) 下列何者是「無線基地台（Access Point）識別名稱」的縮寫？ ①WISP ②APID ③SSID ④AP 。
121. (4) 在 Windows 作業系統中，哪一種無線網路連線設定會限制使用相同無線基地台（Access Point）的其他電腦連線到你的電腦？ ①私人 ②公司 ③住家 ④公共場所 。
122. (3) 在 Windows 作業系統中，連線到無線基地台（Access Point）時，若設定使用網路位置為「公共場所」，則會關閉下列何種功能？ ①省電 ②無線網路連接 ③網路探索 ④自動備份 。
123. (2) 有一些網站會以文字檔的型式在使用者電腦中儲存資訊，當使用者再次進入該網站時，利用這個文字檔可以提供個人化資訊這種文字檔稱為 ①W3C ②Cookie ③Sign-in Seal ④Session 。
124. (2) 一顆硬碟以 MBR 分割表分割，最多可以設定成幾個主要分割區（Primary Partition）？ ①3 ②4 ③5 ④6 。
125. (3) Linux 作業系統中的 man page 資料通常放在 /usr/share/man 的目錄內，可透過修改下列哪一個 configuration file 來變更 man page 的存放位置？ ①/var/man.conf ②/etc/man.conf ③/etc/man.config ④/var/man.config 。
126. (2) Linux 作業系統中的指令「ls -l」可以顯示檔案的 10 個詳細屬性，第一個屬性若是顯示為「b」，則表示該檔案為 ①連結 ②週邊設備 ③一般檔案 ④目錄 。
127. (1) 在 Linux 作業系統中的 ext2 檔案系統中，一個分割區（Partition）所能容納的最大檔案數與下列何者有關？ ①inode 數量 ②block size ③block 數量 ④inode size 。
128. (3) 在 Linux 作業系統的 ext2 檔案系統中，若 block size 為 1024 bytes，則檔案大小的上限為 ①64GB ②1TB ③16GB ④2TB 。
129. (2) 在 Linux 作業系統的 Bash shell 環境中，「命令與檔案補全功能」的快速鍵為 ①Alt 鍵 ②Tab 鍵 ③Esc 鍵 ④Ctrl 鍵 。
130. (1) 在 Linux 作業系統中，使用 /etc/passwd 記錄使用者資料，每個使用者有 7 個欄位，欄位之間以何種符號隔開？ ①冒號 ②分號 ③逗號 ④句號 。
131. (1) 在 Linux 作業系統中，某個檔案權限為 755，對該檔案擁有者（Owner）而言，所代表的意義為何？ ①可讀、可執行、可寫入 ②可讀、可寫入、可寫入 ③可讀、可執行、可執行 ④可寫入、可讀、可讀 。
132. (3) 在 Linux 作業系統中，下列何種方式或指令可以有效且免費地建構防火牆系統？ ①tcp_wrappers ②ipfliter ③iptables ④hosts.deny 。
133. (2) 在 Linux 作業系統中，下列哪一個指令可以用來改變檔案/目錄的權限屬性？ ①chown ②chmod ③chsh ④chpwd 。
134. (4) 在 OSI 網路協定架構中，下列哪一層負責確保網路服務品質（Quality of Service）？ ①實體層 ②資料連結層 ③網路層 ④傳輸層 。
135. (2) 每個標準 ASCII 字元、EBCDIC 字元及 Unicode 字元分別由多少位元所組成？ ①7、7、16 ②7、8、16 ③16、8、7 ④16、8、8 。
136. (3) 在 Linux 作業系統中，下列何者是「系統管理者」的預設帳號？ ①administrator ②manager ③root ④super 。
137. (4) 下列編碼中，何者具有傳輸錯誤更正的能力？ ①同位元（parity bit）碼 ②BCD 碼 ③EBCDIC 碼 ④漢明碼（Hamming code） 。
138. (1) 在 OSI 網路協定架構中，下列哪一層負責管理連線的傳輸方式和安全機制？ ①表示層 ②傳輸層 ③會議層 ④網路層 。
139. (3) 在 Linux 作業系統中，下列哪一個指令可以用來備份檔案？ ①pack ②queue ③tar ④zap 。
140. (4) 在公開金鑰加密法中，甲在傳給乙的資料中建立自己的數位簽章（Digital Signature），其加密方式為 ①以甲的公鑰加密 ②以乙的公鑰加密 ③以乙的私鑰加密 ④以甲的私鑰加密 。
141. (2) 在作業系統排程中，下列何者不是產生「死結（Deadlock）」的必要條件？ ①循環等待（Circular Wait） ②可奪取（Preemption） ③互斥（Mutual Exclusion） ④持有並等待（Partial Allocation） 。
142. (4) 有關「DMA（Direct Memory Access）」之敘述，下列何者錯誤？ ①DMA 利用到 Cycle-Stealing 的方法 ②傳送大量資料時，DMA 比 Programmed I/O 和 Interrupt I/O 快 ③DMA 需要 DMA Controller ④DMA 可增加上網的速度 。
143. (3) 採用存轉式（Store-and-Forward）傳輸資訊的方式是？ ①路由交換（Routing Switching） ②電路交換（Circuit Switching） ③分封交換（Packet Switching） ④信號交換（Signal Switching） 。
144. (3) 下列何者不是「高階語言編譯程式」所提供的功能？ ①語句分析（Lexical Analysis） ②語法分析（Parsing） ③垃圾收集（Garbage Collection） ④目的碼（Objective Code）的產生 。
145. (4) 在網路安全應用中，通常利用雜湊函數（Hash Function）來做為所傳送訊息的指紋（Fingerprint），以便進行訊息驗證；下列哪一個不是雜湊函數？ ①MD4 ②MD5 ③SHA ④DES 。
146. (4) 在 Windows 作業系統的裝置管理員中，某個裝置出現黃色驚歎號（！）時，是表示 ①該裝置尚未啟動 ②無法辨識該裝置 ③該裝置的相關設定已關閉 ④該裝置驅動程式有問題 。
147. (4) 下列何者是沒有採用 P2P 技術的網際網路服務？ ①Skype ②MSN ③BitTorrent ④Email 。
148. (2) 在 Windows 作業系統中，有關「剪貼簿」之敘述，下列何者錯誤？ ①按一下 PrintScreen 鍵，可以將「整個螢幕畫面」複製到剪貼簿中 ②按一下 Ctrl+PrintScreen 鍵，只將「作用中視窗畫面」複製到剪貼簿中 ③執行 Ctrl+V 貼上時，只能使用最後一次所複製的內容 ④在 Word 中加入「剪貼簿」的內容可以複製到 PowerPoint 和 Excel 中 。
149. (2) 下列何種程式語言只能使用在微軟（Microsoft）的 SDK（Software Development Kit）開發環境中？ ①Java ②C# ③Python ④Object-C 。
150. (1) 在 Android 系統中，SDK（Software Development Kit）開發環境主要使用的程式語言是 ①Java ②C# ③Python ④Object-C 。
151. (4) 在 iPhone 系統中，SDK（Software Development Kit）開發環境主要使用的程式語言是 ①Java ②C# ③Python ④Object-C 。
152. (4) 下列何者不是雲端技術的服務層次? ①PaaS（Platform as a Service） ②IaaS（Infrastructure as a Service） ③SaaS（Software as a Service） ④CaaS（Computing as a Service） 。
153. (4) 在 Linux 作業系統的環境變數「PATH」中，每個目錄路徑之間是以哪一種符號隔開？ ①分號 ②逗號 ③句號 ④冒號 。
154. (1) 在 Windows 作業系統的系統變數「Path」中，每個目錄路徑之間是以哪一種符號隔開？ ①分號 ②逗號 ③句號 ④冒號 。
155. (4) 有關螢幕解析度之敘述，下列何者正確？ ①解析度越高，桌面上能顯示的色彩越多 ②解析度不受螢幕和顯示卡的硬體限制 ③解析度不受驅動程式的限制 ④解析度越高，桌面的圖示就越小 。
156. (3) 在 Linux 作業系統安裝時，下列何者一定要設定成單獨分割區的掛載點？ ①/var ②/usr ③swap ④tmp 。
157. (1) 在 Linux 作業系統中，安裝新硬碟分割區 /dev/hdb1 後，需要在下列哪一個檔案中設定開機時自動掛載該分割區？ ①/etc/fstab ②/var/disktab ③/etc/inittab ④/usr/disktab 。
158. (4) 在 Linux 作業系統中，有關執行列印檔案 readme.txt 之指令，下列何者正確？ ①lpp readme.txt ②lpq readme.txt ③lpd readme.txt ④lpr readme.txt 。
159. (4) 在 Windows 作業系統中，有關「休眠」之敘述，下列何者錯誤？ ①會將記憶體中的資料放到硬碟上 ②比「待命」模式省電 ③比「待命」模式需要更長的恢復時間 ④進入「休眠」模式後，硬碟仍持續運轉 。
160. (4) 在 Linux 環境中，檔案 test.sh 的屬性為「-rwxr-xr--」，下列哪一個指令無法將檔案屬性改為「-rwxrwxr-x」？ ①chmod 775 test.sh ②chmod g=rwx,o=rx test.sh ③chmod g+w,o+x test.sh ④chmod 755 test.sh 。
161. (3) 下列何種作業系統不屬於開放原始碼？ ①Android ②Linux ③iOS ④FreeBSD 。
162. (4) 下列何者不屬於作業系統的任務？ ①記憶體分配 ②程序管理 ③網路流量監控 ④版本控制 。
163. (24) 在 Windows 作業系統中，有關區域網路連線裝置之敘述，下列何者正確？ ①每部電腦的作業系統必須是 Windows ②可彼此分享檔案及印表機 ③每台電腦的記憶體容量必須相同 ④公用資料夾是預設的分享資料夾 。
164. (134) 在 Windows 作業系統中，具有進階安全性的 Windows 防火牆有下列哪些設定檔？ ①網域 ②區域 ③私人 ④公用 。
165. (123) 在 Windows 作業系統中，「本機安全性原則」可以設定哪些安全性項目？ ①公開金鑰原則 ②軟體限制原則 ③網路清單管理員原則 ④硬體相容原則 。
166. (234) 下列何者為 WWW 瀏覽器？ ①Writer ②Google Chrome ③Firefox ④Safari 。
167. (23) 下列何者是內送電子郵件之通訊協定？ ①SMTP ②IMAP ③POP3 ④SSL 。
168. (14) 有關「QR Code」之敘述，下列何者正確？ ①二維空間條碼 ②均為黑白兩色 ③在 4 個角落，印有像「回」字的正方圖案 ④可用於存貨管理 。
169. (12) 下列何者屬於 OSI 模型中應用層之通訊協定？ ①HTTP ②FTP ③TCP/IP ④ARP 。
170. (12) TCP 和 IP 分別對應到 OSI 模型中的哪些層？ ①傳輸層 ②網路層 ③應用層 ④表達層 。
171. (124) 有關「IP」之敘述，下列何者正確？ ①192.168.1.1 是一個虛擬 IP ②IPv6 使用 128 位元來表示 IP 位址 ③192.168.1.256 是一個可用的 IP ④192.168.1.1 屬於 Class C 。
172. (23) 下列哪些 IP 位址屬於 Class C？ ①181.23.45.67 ②193.17.17.17 ③201.255.255.2 ④239.255.12.15 。
173. (134) 下列何者為 IPv6 封包型式？ ①Unicast ②Broadcast ③Multicast ④Anycast 。
174. (12) 下列何者為 IPv6 正確位址表示方式？ ①BCE9::5241 ②AB39::2 ③1A7E::257D:39AC::3456 ④5::25D:25::6 。
175. (124) 關於「IPv6」之敘述，下列何者正確？ ①具自動設定機制 ②整合 IPSec 加密協定 ③封包的表頭長度固定為 32Bytes ④提供 2 的 128 次方的位址 。
176. (123) 根據 IANA 的規定，有關通訊協定與常用埠號（Well-Known Port Number）之組合，下列何者正確？ ①FTP:21 ②DNS:53 ③HTTP:80 ④DHCP:76 。
177. (124) 在 Windows Server 作業系統中，有關「唯讀網域控制站」（RODC）之敘述，下列何者正確？ ①RODC 只能接受複寫進來的資料 ②AD 資料庫的內容不包含使用者的密碼 ③AD 資料庫的內容具有可讀寫屬性 ④可用本機系統管理員的身分管理 RODC 。
178. (124) 在 Windows Server 作業系統中，有關網路存取保護（Network Access Protect）之敘述，下列何者正確？ ①確認連線電腦的健康狀態（State of Health）是否符合健康原則 ②可對於「不健康」的電腦進行修正 ③所有「不健康」的電腦皆不能取得任何服務 ④目的是保護網路和電腦安全 。
179. (124) 在 Windows Server 作業系統中，有關「Hyper-V」技術之敘述，下列何者正確？ ①採用 Intel VT 技術的 CPU 支援 Hyper-V 功能 ②採用 AMD VT 技術的 CPU 支援 Hyper-V 功能 ③一部電腦僅能模擬成 1 部虛擬機器 ④能彈性改變虛擬機器的數量及配置 。
180. (14) 在 Linux 環境中，要卸載或退出光碟機，可使用下列何者命令？ ①umount ②unmount ③reject ④eject 。
181. (124) 在 Linux 環境中，要重新開機，可使用下列哪些指令？ ①reboot ②shutdown-r ③shutdown-h ④init6 。
182. (12) 在 Linux 環境中，要查詢磁碟使用狀況，可使用下列哪些指令？ ①df ②du ③dl ④freedisk 。
183. (234) 在 Linux 環境中，要備份 Linux 系統本身或檔案，可使用下列哪些指令？ ①tape ②tar ③dump ④cpio 。
184. (234) 在 Linux 環境中，要顯示 CPU 使用狀況，可使用下列哪些指令？ ①free ②top ③sar ④vmstat 。
`;

const qSec3 = parseSectionText('sec3', '工作項目 03：系統軟體使用', 'Sử dụng Phần mềm Hệ thống', rawSec3);
console.log('Section 3 parsed:', qSec3.length, 'questions');
fs.writeFileSync('./src/data/section3.json', JSON.stringify(qSec3, null, 2));
