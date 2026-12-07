/* eslint-disable no-unused-vars */
// main code of NuTool - IpConfigure
// the sole global variable denoted by capital letters
var NUTOOL_PIN = {
    getg_partNumber_package: function () {
        return g_partNumber_package;
    },
    getg_partNumber_package: function () {
        return g_partNumber_package;
    },
};
NUTOOL_PIN.g_horizontalIndexArray = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'T', 'U', 'V', 'W', 'Y'];


// main code of NuTool - ClockConfigure
// the sole global variable denoted by capital letters

// We can use NUTOOL_CLOCK to access the clock configuration data and functions
var NUTOOL_CLOCK = NUTOOL_PIN;


// main code of NuTool - Peripheral
// the sole global variable denoted by capital letters
var NUTOOL_PER = undefined;

// all the global variables within the immediately-invoked function scope
var //
    // g_bLessThanOrEqualIE8,
    // g_unPrintedCharacters,
    // g_utility = {
    //     getContext: null,
    //     removeContext: null,
    //     addEvent: null,
    //     triggerEvent: null
    // },
    // g_NUC_TreeView_Width = 0,
    // g_Dialog_Width,
    // g_Dialog_Height,
    g_chipTypes = ["M251", "M253", "M031", "NUC100", "M2003"],
    // g_chipTypesDeveloping = ["M030G", "DEMO"],
    g_chipType = "", // "M251",
    // g_updatedSnippetFile = "",
    // g_selectedPartNoValue = "",
    g_partNumber_package = "", // = "M251EC2AE(TSSOP28)",
    g_partNumber_type = "",
    g_supportedGPIOPins = {},
    // g_userHeader = "",
    g_generatedCodeFromPerString = "",
    g_enabledThirdPartyLibString = "",
    g_enabledPeripheralFunctionString = "",
    // g_currentSnippetFilePath = "",
    // g_currentSnippetLayoutath = "",                      No use
    // g_lastCheckedSnippetNode = "",
    g_currentTool = "PeripheralConfigure",
    g_groupIds = {},
    g_recordedIds = {},
    g_perControls = {},
    // g_enabledThirdPartyLibNodes = [],
    // g_enabledPeripheralFunctionNodes = [],
    g_enabledPeripheralFunctionData = {},
    // g_field1SubDIVs = [],
    // g_field1SubDIVsCache = {},
    g_module_snippet = [],
    g_module_snippet_primitive = [],
    // g_module_snippet_buttonId = [],
    g_module_snippet_code = [],
    // g_module_snippet_header = [],
    g_module_snippet_pin = [],
    g_module_snippet_clock = [],
    // g_module_snippet_peripheral = [],
    // g_alpacaFormRepository = [],
    g_object = {},
    // g_toast_pin,
    // g_toast_clock,
    // g_toast_peripheral,
    // g_alpacaFormIndex = 0,
    // g_field1SubIndex = 0,
    // g_thirdPartyLibTreeHeight = 0,
    // g_readConfigFile,
    // g_userSelectUIlanguage,
    g_bReadyForRelease = true, // should be true For Release
    g_bDevelopingTool = false;  // should be false For Release
    // g_bPressEnter = false,
    // g_bInvokedByCDHtmlDialog = true,
    // g_bAlpacaValidationResult = true,
    // g_bCheckNodesBasedOnConfigFile = true;





// Only web version use!!!

// the sole global variable denoted by capital letters
var EXPORT_REACT = {};

var g_bWebVersion = "v1.0"; // v1.0: electron, v2.0: Web
var g_snippetName = "";
var g_perControlsAutoTest = {}; // For autoTest, it need default value. 
var g_perControlsFilter = {}
var g_cfg_projectLoaction = "";
var g_toolVersion = "";
var g_cfg_perFunctions = [];
var g_module_snippet_txt = {};

var g_perControls_pin = {}; // store localPin
var g_perControls_clock = {}; // store localClock

var g_basic_test_mode = null; // Easy to debug

var PATH = {
    // Folder
    // result: "\\..\\..\\result\\",
    result: "\\PeripheralConfigure\\FunctionalTesting\\result\\",
    AutoTest: "\\PeripheralConfigure\\FunctionalTesting\\AutoTest\\",

    // File
    Keil_exe: "C:\\Keil_v5\\UV4\\UV4.exe",
    // Iar_exe: "C:\\Program Files (x86)\\IAR Systems\\Embedded Workbench 8.4\\common\\bin\\IarBuild.exe",
    Iar_exe: "C:\\Program Files (x86)\\IAR Systems\\Embedded Workbench 8.2\\common\\bin\\IarBuild.exe",
    // Gcc_exe: "C:\\Program Files (x86)\\Nuvoton Tools\\NuEclipse\\V1.02.024r\\NuEclipse\\eclipse\\eclipsec.exe",
    Gcc_exe: "C:\\Program Files (x86)\\Nuvoton Tools\\NuEclipse\\V1.02.025a\\NuEclipse\\eclipse\\eclipsec.exe",
    NuLink_exe: "C:\\Program Files (x86)\\Nuvoton Tools\\NuLink Command Tool\\NuLink.exe",
};



var
    g_NUC_Pin_Total_Number = 0,
    g_NUC_Pin_Down_Number = 0,
    g_NUC_Pin_Right_Number = 0,
    g_NUC_Pin_Upper_Number = 0,
    g_NUC_Pin_Left_Number = 0,
    g_NUC_Pin_SideMax_Number = 0,
    g_NUC_Pin_Horizontal_Number = 0,
    g_NUC_Pin_Vertial_Number = 0,

    g_colorForConfiguredByUser = '#FAB92D',
    g_colorForTooltipOnHover = '#41AF88',
    g_colorForFocusedByMouse = '#FC517E',
    g_colorForNotGPIO = 'darkgrey',

    g_commonStringFont = '12px Arial',
    g_NUC_Pin_Interval = 0,
    g_bLessThanOrEqualIE8 = false,

    g_NUC_Pin_Padding = 24,
    g_NUC_Chip_Padding = 25,
    g_NUC_Pin_Width = 16,
    g_NUC_Pin_Height = 40,
    g_NUC_Pin_Radius = 30,

    g_NUC_Chip_StartPoint_X = 0,// the X coordinate of upper-left corner of the chip
    g_NUC_Chip_StartPoint_Y = 0,// the Y coordinate of upper-left corner of the chip

    g_bShowPinDescriptions = false,

    g_Canvas_Width = 0,  // the whole canvas width
    g_Canvas_Height = 0, // the whole canvas height
    g_Dialog_Width = 0,  // the app's dialog width
    g_Dialog_Height = 0, // the app's dialog height
    g_NUC_rootTree_Height = 0,  // the height of the left TreeView. It will be dynamic.
    g_NUC_Chip_Length = 0,      // the length of one side of the chip

    g_gpio_MFPs = [],
    g_module_pins = [],
    g_pinCurrentDescription = [],
    g_unusedGPIO = {},


    g_disabledSubNodesArray = [],
    g_disabledLeafNodesArray = [],

    g_module_functions = [],
    g_chipPinDescriptions = []
    ;

// For Loading Config File
var g_pinsConfiguredByGPIO = [],
    g_userDefinedPin = {},
    g_lockedPin = [],
    g_read_gpio_MFPs = []
    ;


var g_read_cfg_pkgs = [];

var g_gpio_MFPsString,
    g_gpio_MFPsString1,
    g_pinCurrentStateString,
    g_pinsConfiguredByGPIOstring,
    g_pinCurrentModule,
    g_userDefinedPinString,
    g_lockededPinString,
    g_briefName = "NuMicro",
    g_copyrightCompanyName = " Nuvoton Technology Corp."
    ;

var g_includeHeadFileString,
    g_generatedCodeByPinString,
    g_generatedCodeByModuleString,
    g_generatedCodeByGPIOstring,
    g_gpio_MFPsStringForFunctionalTest,
    g_gpio_MFPsStringForFunctionalTest1,
    g_pin_descriptions
    ;

// Connect to Target Chip
var deviceConnected = false,
    connectedDevicePID,
    completePIDList = [],
    worker
    ;



// Clock Configuration
var g_clockRegisterNames = [];
var g_clockRegs = [];


// ClockConfigure 的配色表，這裡是唯一的定義處
// 為了方便搜尋，CSS 變數沿用同一組關鍵字（含大小寫），只多一個 --nu- 前綴：
// JS 寫 NUTOOL_COLOR.ACTIVE_BG，*.css 寫 var(--nu-ACTIVE_BG)
var NUTOOL_COLOR = {
    // 文字
    TEXT: '#000000',
    TEXT_STRONG: '#262626',
    TEXT_MUTED: '#5a6b7d',
    TEXT_DISABLED: '#c0c0c0',
    TEXT_ON_ACTIVE: '#ffffff',
    TEXT_FREQUENCY: '#2e2efe',   // 實際頻率的數值
    TEXT_EMPTY: '#bc8484',       // 查不到 PLL 候選組合時的提示

    // 底色 
    SURFACE: '#ffffff',
    SURFACE_MUTED: '#f6f8fa',

    // 框線與訊號線
    BORDER: '#dfe6ee',
    BORDER_LIGHT: '#eceff2',
    BORDER_STRONG: '#d4dbe2',
    BORDER_SOFT: '#e0e6ec',
    BORDER_INPUT: '#d9d9d9',
    LINE: '#595959',             // 除頻器之後的線
    WIRE: '#c9d3de',             // 未選中的時脈源到多工器的線
    EDGE: '#b0c4d4',             // 時脈樹的連線
    GRID: '#dde5ee',             // 時脈樹的背景格點
    KNOB: '#bfbfbf',             // 時脈源的圓鈕外框

    // 主色（藍）：啟用中的訊號、被選定的時脈源、輸出框
    ACTIVE: '#1677ff',
    ACTIVE_STRONG: '#0958d9',    // 輸出節點的實心底色
    ACTIVE_HOVER: '#8cb8ec',
    ACTIVE_BG: '#f0f7ff',
    ACTIVE_BG_SOFT: '#f5faff',
    ACTIVE_BG_HOVER: '#f7fbff',
    GLOW_ACTIVE: 'rgba(22, 119, 255, 0.35)',     // 生效中的訊號線與狀態燈的光暈

    // 時脈樹節點的狀態。前景與 *_BG 一律同色系，*_BG 取前景的淡底色，
    // 才不會發生深底配深字、字看不見的情況
    ENABLED: '#1e90ff',          // dodgerblue
    ENABLED_BG: '#eef7ff',
    HOVER: '#4682b4',            // steelblue
    SELECTED: '#0000cd',         // mediumblue
    SELECTED_BG: '#e8e8f8',
    MATCHED: '#00008b',          // darkblue，關鍵字命中
    MATCHED_BG: '#fff2a8',       // 圓溫一點的搜尋黃，純 yellow 在大面積下太刺眼
    // 拖曳時可以放開的時脈源。matched 與 droppable 會同時落在同一個節點上，
    // 原本兩邊都是黃／琥珀色系分不出來，這裡改用綠色（也是「可以放這裡」的通例）
    DROPPABLE: '#2e9e6b',
    DROPPABLE_BG: '#eefaf3',
    ROW_SELECTED_BG: '#b0c4de',  // PLL 候選清單被選定的那一列

    // 陰影與光暈，含透明度所以直接存 rgba()
    SHADOW: 'rgba(24, 47, 78, 0.08)',
    SHADOW_HOVER: 'rgba(24, 47, 78, 0.16)',
    SHADOW_DRAGGING: 'rgba(24, 47, 78, 0.24)',
    RING_SELECTED: 'rgba(0, 0, 205, 0.14)',      // 跟 SELECTED 同色系
    RING_DROP_TARGET: 'rgba(0, 0, 205, 0.22)',
    RING_DROPPABLE: 'rgba(46, 158, 107, 0.2)',   // 跟 DROPPABLE 同色系

    // Enable / Disable 切換鈕
    SWITCH_BG: '#dddddd',
    SWITCH_TEXT: '#333333',
    SWITCH_ON: '#00008b',        // darkblue
    SWITCH_OFF: '#696969',       // dimgrey

    // 分頁按鈕
    TAB_BG: '#cccccc',
    TAB_TEXT: '#6b6b6b',
    TAB_ACTIVE_BG: '#e6e6e6',
    TAB_ACTIVE_TEXT: '#000000',
    TAB_DISABLED_TEXT: '#a6a6a6',
};

// 把上面的配色掛到 :root 上，讓 *.css 可以用 var(--nu-TEXT)、var(--nu-ACTIVE_BG) 取用，
// CSS 與 JS 才不會各自維護一份色碼。CSS 變數名稱大小寫敏感，這裡刻意不轉小寫，
// 這樣搜尋 ACTIVE_BG 就能同時找到 JS 與 CSS 兩邊的用法
(function publishNuToolColors() {
    var key;

    for (key in NUTOOL_COLOR) {
        if (Object.prototype.hasOwnProperty.call(NUTOOL_COLOR, key)) {
            document.documentElement.style.setProperty('--nu-' + key, NUTOOL_COLOR[key]);
        }
    }
})();