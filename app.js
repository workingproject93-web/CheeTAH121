const SUPABASE_URL = 'https://vqiqygkbdkbcgychbaup.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_GTdgyCcPU3cfx4HECbsERA_cTEv-jzC';
// Keep Telegram chat IDs and bot tokens in Supabase Edge Function Secrets, never in this file.

const authCard = document.getElementById('authCard');
const toSignup = document.getElementById('toSignup');
const toLogin = document.getElementById('toLogin');

const toggleLoginPass = document.getElementById('toggleLoginPass');
const loginPassword = document.getElementById('loginPassword');

const toggleSignupPass = document.getElementById('toggleSignupPass');
const signupPassword = document.getElementById('signupPassword');

const loginForm = document.getElementById('loginForm');
const rememberMe = document.getElementById('rememberMe');
const signupForm = document.getElementById('signupForm');
const authWrapper = document.querySelector('.auth-wrapper');
const dashboard = document.getElementById('dashboard');
const dashboardEmail = document.getElementById('dashboardEmail');
const appLauncher = document.getElementById('appLauncher');
const whatsappApp = document.getElementById('whatsappApp');
const logoutButton = document.getElementById('logoutButton');
const openWhatsAppButton = document.getElementById('openWhatsApp');
const backToAppsButton = document.getElementById('backToApps');
const whatsappUser = document.getElementById('whatsappUser');
const chatSearch = document.getElementById('chatSearch');
const chatList = document.getElementById('chatList');
const messageList = document.getElementById('messageList');
const messageForm = document.getElementById('messageForm');
const messageInput = document.getElementById('messageInput');
const attachmentInput = document.getElementById('attachmentInput');
const attachmentButton = document.getElementById('attachmentButton');
const recordVoiceButton = document.getElementById('recordVoiceButton');
const chatDialog = document.getElementById('chatDialog');
const contactSearch = document.getElementById('contactSearch');
const contactPickerList = document.getElementById('contactPickerList');
const groupMembersList = document.getElementById('groupMembersList');
const createGroupForm = document.getElementById('createGroupForm');
const groupPhotoInput = document.getElementById('groupPhotoInput');
const groupPhotoPreview = document.getElementById('groupPhotoPreview');
const directChatPanel = document.getElementById('directChatPanel');
const groupChatPanel = document.getElementById('groupChatPanel');
const pinnedMessageBanner = document.getElementById('pinnedMessageBanner');
const pinnedMessageText = document.getElementById('pinnedMessageText');
const loginPanel = document.querySelector('.login-panel');
const forgotPassword = document.getElementById('forgotPassword');
const resetEmail = document.getElementById('resetEmail');
const verifyForm = document.getElementById('verifyForm');
const recoveryNotice = document.getElementById('recoveryNotice');
const resetCode = document.getElementById('resetCode');
const verifySubmit = document.getElementById('verifySubmit');
const resendRecoveryCode = document.getElementById('resendRecoveryCode');
const verifyStep = document.getElementById('verifyStep');
const newPasswordStep = document.getElementById('newPasswordStep');
const resetPasswordForm = document.getElementById('resetPasswordForm');
const newPassword = document.getElementById('newPassword');
const confirmNewPassword = document.getElementById('confirmNewPassword');
const backToLogin = document.getElementById('backToLogin');
const backToLoginAfterReset = document.getElementById('backToLoginAfterReset');

const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const languageArabic = document.getElementById('languageArabic');
const languageEnglish = document.getElementById('languageEnglish');
const toast = document.getElementById('toast');
const toastIcon = document.getElementById('toastIcon').querySelector('i');
const toastMessage = document.getElementById('toastMessage');
const toastAction = document.getElementById('toastAction');
const toastClose = document.getElementById('toastClose');
let toastTimeout;
let toastHideTimeout;
let toastActionCallback;
let recoveryCodeRequested = false;
let recoveryResetCode = '';
let currentUser = null;
let chatConversations = [];
let chatContacts = [];
let activeChatId = null;
let chatPollTimer;
let groupPhotoDataUrl = null;
let voiceRecorder = null;
let voiceRecordingStream = null;
let voiceRecordingChunks = [];
let voiceRecordingChatId = null;
let voiceRecordingCancelled = false;
let editingMessageId = null;
let refreshSessionPromise = null;

const translations = {
  en: {
    title: 'Welcome - Login & Create Account',
    language: 'Choose language',
    themeLabel: 'Toggle Dark and Light Mode',
    themeTitle: 'Switch Theme',
    welcome: 'Welcome',
    loginSubtitle: 'Login to continue your journey',
    emailAddress: 'Email Address',
    password: 'Password',
    rememberMe: 'Remember me',
    forgotPassword: 'Forgot Password?',
    login: 'Login',
    noAccount: "Don't have an account?",
    switchToSignup: 'Switch to Create Account',
    resetPassword: 'Reset Password',
    resetSubtitle: 'Enter your email. The administrator will send a recovery code to you through Telegram.',
    recoveryCode: '4-digit recovery code',
    verificationCode: 'Verification Code',
    codeDigit1: 'Code digit 1',
    codeDigit2: 'Code digit 2',
    codeDigit3: 'Code digit 3',
    codeDigit4: 'Code digit 4',
    continue: 'Continue',
    backToLogin: 'Back to Login',
    newPasswordTitle: 'New Password',
    newPasswordSubtitle: 'Choose and confirm your new password',
    newPassword: 'New Password',
    confirmNewPassword: 'Confirm New Password',
    createAccount: 'Create Account',
    fullName: 'Full Name',
    confirmPassword: 'Confirm Password',
    createAccountButton: 'CREATE ACCOUNT',
    alreadyAccount: 'Already have an account?',
    switchToLogin: 'Switch to Login',
    toggleLoginPassword: 'Toggle Login Password',
    toggleSignupPassword: 'Toggle Signup Password',
    toggleNewPassword: 'Toggle New Password',
    togglePasswordConfirmation: 'Toggle Password Confirmation',
    passwordMismatch: 'Passwords do not match!',
    dismissMessage: 'Dismiss message',
    formValidationError: 'Please check the required fields and enter valid information.',
    accountNotFound: 'No account exists with this email. Create an account to continue.',
    wrongPassword: 'Incorrect password. You can try again or reset your password.',
    emailAlreadyRegistered: 'An account with this email already exists. Sign in instead.',
    accountCreated: 'Account created. Verify your email, then wait for administrator approval before signing in.',
    accountPending: 'Your account is waiting for administrator approval. Please try signing in again later.',
    serverUnavailable: 'Could not reach Supabase. Check your internet connection, then verify the project URL, API key, and browser network errors.',
    networkOffline: 'You appear to be offline. Reconnect to the internet and try again.',
    databaseSetupRequired: 'Supabase is reachable, but its database setup is incomplete. Run the full schema.sql file in the Supabase SQL Editor.',
    accountProfileMissing: 'Your Supabase account profile is missing. Run schema.sql in the Supabase SQL Editor and check the profile creation trigger.',
    recoveryFunctionMissing: 'The Telegram recovery Edge Function is not deployed. Deploy telegram-password-reset to this Supabase project.',
    recoveryFunctionUnauthorized: 'Supabase rejected the recovery function request. Deploy telegram-password-reset with --no-verify-jwt.',
    recoveryOriginNotAllowed: 'The website origin is not allowed. Open the published HTTPS site and set SITE_URL to its exact origin in Supabase Function Secrets.',
    recoveryFunctionNotConfigured: 'The recovery function is missing required Supabase or Telegram secrets. Check its Edge Function Secrets.',
    recoveryFunctionUnavailable: 'Could not reach the Telegram recovery function. Check that it is deployed and that the website origin is allowed.',
    recoveryNeedsHttps: 'Open the published website over HTTPS. Telegram recovery cannot run from a local file.',
    recoveryCodeRequired: 'Enter the 4-digit code sent to the administrator.',
    recoveryCodeFormat: 'The recovery code must contain exactly 4 digits.',
    signInRequired: 'Your sign-in session has expired. Sign in again.',
    supabaseNotConfigured: 'Add your Supabase Project URL and Publishable key at the top of app.js.',
    invalidInput: 'Please check the information you entered.',
    rateLimited: 'Too many attempts. Please wait a while and try again.',
    recoveryRequested: 'If this email has an account, a password reset link was sent to it.',
    recoveryEmailSent: 'If this email has an account, its recovery code was sent to the administrator on Telegram.',
    resendRecoveryEmail: 'Send another code',
    recoveryLinkReady: 'Choose a new password to finish resetting your account.',
    invalidCode: 'The verification code is incorrect.',
    expiredCode: 'The code expired. Request a new one.',
    tooManyCodeAttempts: 'Too many incorrect codes. Request a new code.',
    passwordResetSuccess: 'Your password has been updated. Sign in with your new password.',
    sendRecoveryCode: 'Send code to administrator',
    verifyCode: 'Verify code',
    resendCode: 'Send another code',
    telegramUnavailable: 'The administrator Telegram bot could not receive the code. Try again later.',
    codeSentToAdmin: 'If this email has an account, its recovery code was sent to the administrator on Telegram.',
    createAccountAction: 'Create account',
    forgotPasswordAction: 'Forgot password?',
    signInAction: 'Sign in',
    dashboardEyebrow: 'YOUR ACCOUNT',
    dashboardTitle: 'Welcome back',
    dashboardGreeting: 'You are signed in as',
    dashboardReadyTitle: 'You’re all set',
    dashboardReadyText: 'Your sign-in page is ready to connect to your account services.',
    logout: 'Log out',
    appShelfEyebrow: 'YOUR WORKSPACE',
    appShelfTitle: 'Choose an app',
    appShelfCount: '1 app ready',
    whatsappTileDescription: 'Chats, right here in your workspace',
    calendarApp: 'Calendar',
    notesApp: 'Notes',
    comingSoon: 'Coming soon',
    soonBadge: 'SOON',
    workspaceNote: 'Your account stays signed in when you switch between apps.',
    backToApps: 'All apps',
    whatsappDemo: 'Workspace chats',
    whatsappRegion: 'WhatsApp workspace',
    conversationLabel: 'Conversation',
    chatPrivacyNotice: 'Workspace chats are saved to your account and visible to conversation members.',
    chatsLabel: 'MESSAGES',
    chatsTitle: 'Chats',
    searchChats: 'Search or start a new chat',
    chatListFooter: 'Registered workspace members',
    onlineStatus: 'Online',
    offlineStatus: 'offline',
    directChatStatus: 'Direct chat',
    typeMessage: 'Type a message',
    attachFile: 'Attach a file (up to 10 MB)',
    recordVoice: 'Record a voice message',
    stopVoice: 'Stop and send voice message',
    sentOneCheck: 'Sent; recipient is offline',
    sentTwoChecks: 'Recipient is online',
    photoAttachment: 'Photo',
    voiceMessage: 'Voice message',
    fileAttachment: 'File',
    attachmentTooLarge: 'Files must be 10 MB or smaller.',
    voiceRecordingUnavailable: 'Voice recording is unavailable. Allow microphone access and use HTTPS or localhost.',
    newChat: 'New chat',
    chatFilters: 'Chat filters',
    sendMessage: 'Send message',
    noChatsFound: 'No chats found',
    todayLabel: 'Today',
    noMessagesYet: 'No messages yet. Send the first one.',
    selectConversation: 'Choose a person or group to start chatting.',
    groupMembersCount: '{count} members',
    groupOnlineCount: '{count} online',
    groupDialogTitle: 'Create a group',
    createGroup: 'Create group',
    groupName: 'Group name',
    chooseGroupPhoto: 'Choose a group photo',
    chooseMembers: 'Select people to add',
    searchPeople: 'Search registered people',
    directChat: 'Direct chat',
    newGroup: 'New group',
    chatDialogEyebrow: 'CONTACTS',
    chatType: 'Chat type',
    closeDialog: 'Close',
    noRegisteredPeople: 'No other registered accounts yet.',
    selectAtLeastOneMember: 'Choose at least one person for the group.',
    messageEdited: 'edited',
    deletedMessage: 'This message was deleted',
    pinnedMessage: 'Pinned message',
    pinMessage: 'Pin message',
    unpinMessage: 'Unpin message',
    editMessage: 'Edit message',
    deleteMessage: 'Delete message',
    copyMessage: 'Copy message',
    saveEdit: 'Save',
    cancelEdit: 'Cancel',
    confirmDeleteMessage: 'Delete this message?',
    messageCopied: 'Message copied.',
    messageSaved: 'Message updated.',
    messageDeleted: 'Message deleted.',
    messagePinUpdated: 'Pin updated.',
    chatUnavailable: 'Could not load chats. Try opening WhatsApp again.',
    groupCreated: 'Group created.',
    editedLabel: 'edited',
    contactLabel: 'Contact',
    onlineMember: 'member',
    messageSendFailed: 'Message could not be sent. Please try again.',
    photoTooLarge: 'Choose an image smaller than 5 MB.',
    groupNameRequired: 'Enter a group name.',
    conversationMembers: 'Conversation members',
    membersListTitle: 'Members',
    memberNotFound: 'That account could not be found. Refresh the list and try again.',
    chatNotFound: 'This conversation is not available to your account.',
    messageNotFound: 'That message is no longer available.'
  },
  ar: {
    title: 'مرحبًا - تسجيل الدخول وإنشاء حساب',
    language: 'اختر اللغة',
    themeLabel: 'تبديل الوضع الداكن والفاتح',
    themeTitle: 'تغيير المظهر',
    welcome: 'مرحبًا بك',
    loginSubtitle: 'سجّل الدخول لمتابعة رحلتك',
    emailAddress: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    rememberMe: 'تذكرني',
    forgotPassword: 'هل نسيت كلمة المرور؟',
    login: 'تسجيل الدخول',
    noAccount: 'ليس لديك حساب؟',
    switchToSignup: 'الانتقال إلى إنشاء حساب',
    resetPassword: 'إعادة تعيين كلمة المرور',
    resetSubtitle: 'أدخل بريدك الإلكتروني. سيرسل لك المسؤول رمز الاستعادة عبر Telegram.',
    recoveryCode: 'رمز استعادة من 4 أرقام',
    verificationCode: 'رمز التحقق',
    codeDigit1: 'الخانة الأولى من الرمز',
    codeDigit2: 'الخانة الثانية من الرمز',
    codeDigit3: 'الخانة الثالثة من الرمز',
    codeDigit4: 'الخانة الرابعة من الرمز',
    continue: 'متابعة',
    backToLogin: 'العودة إلى تسجيل الدخول',
    newPasswordTitle: 'كلمة مرور جديدة',
    newPasswordSubtitle: 'اختر كلمة المرور الجديدة وأكدها',
    newPassword: 'كلمة مرور جديدة',
    confirmNewPassword: 'تأكيد كلمة المرور الجديدة',
    createAccount: 'إنشاء حساب',
    fullName: 'الاسم الكامل',
    confirmPassword: 'تأكيد كلمة المرور',
    createAccountButton: 'إنشاء الحساب',
    alreadyAccount: 'لديك حساب بالفعل؟',
    switchToLogin: 'العودة إلى تسجيل الدخول',
    toggleLoginPassword: 'إظهار أو إخفاء كلمة مرور الدخول',
    toggleSignupPassword: 'إظهار أو إخفاء كلمة مرور التسجيل',
    toggleNewPassword: 'إظهار أو إخفاء كلمة المرور الجديدة',
    togglePasswordConfirmation: 'إظهار أو إخفاء تأكيد كلمة المرور',
    passwordMismatch: 'كلمتا المرور غير متطابقتين!',
    dismissMessage: 'إغلاق الرسالة',
    formValidationError: 'يرجى مراجعة الحقول المطلوبة وإدخال بيانات صحيحة.',
    accountNotFound: 'لا يوجد حساب بهذا البريد الإلكتروني. أنشئ حسابًا للمتابعة.',
    wrongPassword: 'كلمة المرور غير صحيحة. يمكنك المحاولة مرة أخرى أو إعادة تعيينها.',
    emailAlreadyRegistered: 'يوجد حساب بهذا البريد بالفعل. سجّل الدخول بدلًا من ذلك.',
    accountCreated: 'تم إنشاء الحساب. تحقق من بريدك، ثم انتظر موافقة المسؤول قبل تسجيل الدخول.',
    accountPending: 'حسابك بانتظار موافقة المسؤول. حاول تسجيل الدخول لاحقًا.',
    serverUnavailable: 'تعذّر الوصول إلى Supabase. تحقق من اتصال الإنترنت، ثم راجع رابط المشروع ومفتاح API وأخطاء الشبكة في المتصفح.',
    networkOffline: 'يبدو أن اتصال الإنترنت غير متاح. اتصل بالإنترنت ثم حاول مجددًا.',
    databaseSetupRequired: 'الاتصال بـ Supabase يعمل، لكن إعداد قاعدة البيانات غير مكتمل. شغّل ملف schema.sql الكامل في SQL Editor داخل Supabase.',
    accountProfileMissing: 'ملف الحساب غير موجود في قاعدة بيانات Supabase. شغّل schema.sql وتحقق من مشغّل إنشاء الملفات الشخصية.',
    recoveryFunctionMissing: 'دالة استعادة Telegram غير منشورة. انشر telegram-password-reset ضمن Edge Functions في مشروع Supabase.',
    recoveryFunctionUnauthorized: 'رفض Supabase طلب دالة الاستعادة. أعد نشر telegram-password-reset باستخدام --no-verify-jwt.',
    recoveryOriginNotAllowed: 'عنوان الموقع غير مسموح. افتح الموقع المنشور عبر HTTPS واجعل SITE_URL في أسرار الدالة مطابقًا لأصل الموقع تمامًا.',
    recoveryFunctionNotConfigured: 'تنقص دالة الاستعادة أسرار Supabase أو Telegram. راجع Edge Function Secrets.',
    recoveryFunctionUnavailable: 'تعذّر الوصول إلى دالة استعادة Telegram. تحقق من نشرها ومن السماح بعنوان الموقع.',
    recoveryNeedsHttps: 'افتح الموقع المنشور باستخدام HTTPS؛ استعادة Telegram لا تعمل عند فتح ملف محلي.',
    recoveryCodeRequired: 'أدخل الرمز المكوّن من 4 أرقام الذي وصل للمسؤول.',
    recoveryCodeFormat: 'يجب أن يتكوّن رمز الاستعادة من 4 أرقام بالضبط.',
    signInRequired: 'انتهت جلسة الدخول. سجّل الدخول مجددًا.',
    supabaseNotConfigured: 'أضف رابط مشروع Supabase ومفتاح Publishable في أعلى ملف app.js.',
    invalidInput: 'يرجى مراجعة البيانات التي أدخلتها.',
    rateLimited: 'محاولات كثيرة. انتظر قليلًا ثم حاول مرة أخرى.',
    recoveryRequested: 'إذا كان لهذا البريد حساب، فسيصل رمز الاستعادة إلى المسؤول عبر Telegram.',
    recoveryEmailSent: 'إذا كان لهذا البريد حساب، فقد أُرسل رمز الاستعادة إلى المسؤول عبر Telegram.',
    resendRecoveryEmail: 'إرسال رمز آخر',
    recoveryLinkReady: 'اختر كلمة مرور جديدة لإكمال استعادة الحساب.',
    invalidCode: 'رمز التحقق غير صحيح.',
    expiredCode: 'انتهت صلاحية الرمز. اطلب رمزًا جديدًا.',
    tooManyCodeAttempts: 'محاولات كثيرة برموز خاطئة. اطلب رمزًا جديدًا.',
    passwordResetSuccess: 'تم تحديث كلمة المرور. سجّل الدخول بكلمة المرور الجديدة.',
    sendRecoveryCode: 'إرسال الرمز للمسؤول',
    verifyCode: 'التحقق من الرمز',
    resendCode: 'إرسال رمز آخر',
    telegramUnavailable: 'تعذّر إرسال الرمز إلى بوت Telegram الخاص بالمسؤول. حاول لاحقًا.',
    codeSentToAdmin: 'إذا كان لهذا البريد حساب، فقد أُرسل رمز الاستعادة إلى المسؤول عبر Telegram.',
    createAccountAction: 'إنشاء حساب',
    forgotPasswordAction: 'نسيت كلمة المرور؟',
    signInAction: 'تسجيل الدخول',
    dashboardEyebrow: 'حسابك',
    dashboardTitle: 'مرحبًا بعودتك',
    dashboardGreeting: 'تم تسجيل الدخول باستخدام',
    dashboardReadyTitle: 'أنت جاهز',
    dashboardReadyText: 'أصبحت واجهة حسابك جاهزة للربط بخدمات الحساب.',
    logout: 'تسجيل الخروج',
    appShelfEyebrow: 'مساحة عملك',
    appShelfTitle: 'اختر تطبيقًا',
    appShelfCount: 'تطبيق واحد جاهز',
    whatsappTileDescription: 'محادثاتك داخل مساحة العمل',
    calendarApp: 'التقويم',
    notesApp: 'الملاحظات',
    comingSoon: 'قريبًا',
    soonBadge: 'قريبًا',
    workspaceNote: 'سيظل حسابك مسجلًا عند التنقل بين التطبيقات.',
    backToApps: 'كل التطبيقات',
    whatsappDemo: 'محادثات مساحة العمل',
    whatsappRegion: 'مساحة محادثات واتساب',
    conversationLabel: 'المحادثة',
    chatPrivacyNotice: 'تُحفظ محادثات مساحة العمل في حسابك وتظهر لأعضاء المحادثة.',
    chatsLabel: 'الرسائل',
    chatsTitle: 'المحادثات',
    searchChats: 'ابحث أو ابدأ محادثة جديدة',
    chatListFooter: 'أعضاء مساحة العمل المسجلون',
    onlineStatus: 'متصل الآن',
    offlineStatus: 'غير متصل',
    directChatStatus: 'محادثة فردية',
    typeMessage: 'اكتب رسالة',
    attachFile: 'إرفاق ملف (حتى 10 ميجابايت)',
    recordVoice: 'تسجيل رسالة صوتية',
    stopVoice: 'إنهاء وإرسال الرسالة الصوتية',
    sentOneCheck: 'تم الإرسال؛ المستلم غير متصل',
    sentTwoChecks: 'المستلم متصل الآن',
    photoAttachment: 'صورة',
    voiceMessage: 'رسالة صوتية',
    fileAttachment: 'ملف',
    attachmentTooLarge: 'يجب ألا يتجاوز حجم الملف 10 ميجابايت.',
    voiceRecordingUnavailable: 'التسجيل الصوتي غير متاح. اسمح باستخدام الميكروفون وافتح الموقع عبر HTTPS أو localhost.',
    newChat: 'محادثة جديدة',
    chatFilters: 'تصفية المحادثات',
    sendMessage: 'إرسال الرسالة',
    noChatsFound: 'لم يتم العثور على محادثات',
    todayLabel: 'اليوم',
    noMessagesYet: 'لا توجد رسائل بعد. أرسل أول رسالة.',
    selectConversation: 'اختر شخصًا أو مجموعة لبدء المحادثة.',
    groupMembersCount: '{count} أعضاء',
    groupOnlineCount: '{count} متصل الآن',
    groupDialogTitle: 'إنشاء مجموعة',
    createGroup: 'إنشاء المجموعة',
    groupName: 'اسم المجموعة',
    chooseGroupPhoto: 'اختر صورة للمجموعة',
    chooseMembers: 'حدد الأشخاص لإضافتهم',
    searchPeople: 'ابحث بين الحسابات المسجلة',
    directChat: 'محادثة فردية',
    newGroup: 'مجموعة جديدة',
    chatDialogEyebrow: 'جهات الاتصال',
    chatType: 'نوع المحادثة',
    closeDialog: 'إغلاق',
    noRegisteredPeople: 'لا توجد حسابات أخرى مسجلة بعد.',
    selectAtLeastOneMember: 'اختر شخصًا واحدًا على الأقل للمجموعة.',
    messageEdited: 'تم التعديل',
    deletedMessage: 'تم حذف هذه الرسالة',
    pinnedMessage: 'رسالة مثبتة',
    pinMessage: 'تثبيت الرسالة',
    unpinMessage: 'إلغاء تثبيت الرسالة',
    editMessage: 'تعديل الرسالة',
    deleteMessage: 'حذف الرسالة',
    copyMessage: 'نسخ الرسالة',
    saveEdit: 'حفظ',
    cancelEdit: 'إلغاء',
    confirmDeleteMessage: 'هل تريد حذف هذه الرسالة؟',
    messageCopied: 'تم نسخ الرسالة.',
    messageSaved: 'تم تعديل الرسالة.',
    messageDeleted: 'تم حذف الرسالة.',
    messagePinUpdated: 'تم تحديث التثبيت.',
    chatUnavailable: 'تعذّر تحميل المحادثات. حاول فتح واتساب مرة أخرى.',
    groupCreated: 'تم إنشاء المجموعة.',
    editedLabel: 'تم التعديل',
    contactLabel: 'جهة اتصال',
    onlineMember: 'عضو',
    messageSendFailed: 'تعذّر إرسال الرسالة. حاول مرة أخرى.',
    photoTooLarge: 'اختر صورة حجمها أقل من 5 ميجابايت.',
    groupNameRequired: 'أدخل اسم المجموعة.',
    conversationMembers: 'أعضاء المحادثة',
    membersListTitle: 'الأعضاء',
    memberNotFound: 'لم يتم العثور على هذا الحساب. حدّث القائمة وحاول مرة أخرى.',
    chatNotFound: 'هذه المحادثة غير متاحة لحسابك.',
    messageNotFound: 'هذه الرسالة لم تعد متاحة.'
  }
};

function applyLanguage(language) {
  const locale = translations[language] ? language : 'en';
  const dictionary = translations[locale];

  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  document.title = dictionary.title;
  document.getElementById('languageSwitch').setAttribute('aria-label', dictionary.language);
  themeToggle.setAttribute('aria-label', dictionary.themeLabel);
  themeToggle.title = dictionary.themeTitle;
  toastClose.setAttribute('aria-label', dictionary.dismissMessage);

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = dictionary[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = dictionary[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const key = element.dataset.i18nAria;
    element.setAttribute('aria-label', dictionary[key]);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    const key = element.dataset.i18nTitle;
    element.title = dictionary[key];
  });
  const recording = voiceRecorder?.state === 'recording';
  recordVoiceButton.setAttribute('aria-label', dictionary[recording ? 'stopVoice' : 'recordVoice']);
  recordVoiceButton.title = dictionary[recording ? 'stopVoice' : 'recordVoice'];

  if (typeof renderChatList === 'function') {
    renderChatList();
    renderConversation();
    renderContactPickers();
    if (chatDialog.open) {
      setChatDialogTab(groupChatPanel.hidden ? 'direct' : 'group');
    }
  }

  languageArabic.classList.toggle('is-active', locale === 'ar');
  languageArabic.setAttribute('aria-pressed', String(locale === 'ar'));
  languageEnglish.classList.toggle('is-active', locale === 'en');
  languageEnglish.setAttribute('aria-pressed', String(locale === 'en'));
  localStorage.setItem('language', locale);
}

let activeMessages = [];

function currentLanguage() {
  return document.documentElement.lang === 'ar' ? 'ar' : 'en';
}

function getChatName(chat) {
  if (chat.type === 'group') {
    return chat.name;
  }
  return chat.name || chat.members?.find((member) => member.email !== currentUser?.email)?.name || '';
}

function getOtherMember(chat) {
  return chat.members?.find((member) => member.email !== currentUser?.email);
}

function getLastMessage(chat) {
  if (chat.lastMessageDeleted) {
    return translations[currentLanguage()].deletedMessage;
  }
  if (chat.lastMessageKind === 'image') {
    return translations[currentLanguage()].photoAttachment;
  }
  if (chat.lastMessageKind === 'audio') {
    return translations[currentLanguage()].voiceMessage;
  }
  if (chat.lastMessageKind === 'file') {
    return chat.lastAttachmentName || translations[currentLanguage()].fileAttachment;
  }
  return chat.lastMessage || '';
}

function renderChatList() {
  if (!chatList) {
    return;
  }

  const language = currentLanguage();
  const query = chatSearch.value.trim().toLocaleLowerCase(language);
  const visibleChats = chatConversations.filter((chat) =>
    `${getChatName(chat)} ${getLastMessage(chat)}`
      .toLocaleLowerCase(language)
      .includes(query));

  chatList.replaceChildren();
  visibleChats.forEach((chat) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `chat-row${chat.id === activeChatId ? ' is-active' : ''}`;
    button.setAttribute('aria-current', chat.id === activeChatId ? 'true' : 'false');
    button.addEventListener('click', () => selectChat(chat.id));

    const avatar = createChatAvatar(chat);

    const details = document.createElement('span');
    details.className = 'chat-row-details';
    const heading = document.createElement('span');
    heading.className = 'chat-row-heading';
    const name = document.createElement('strong');
    name.textContent = getChatName(chat);
    const time = document.createElement('time');
    time.textContent = chat.lastMessageAt ? new Date(chat.lastMessageAt).toLocaleTimeString(
      language === 'ar' ? 'ar-EG' : 'en-US',
      { hour: '2-digit', minute: '2-digit' }
    ) : '';
    heading.append(name, time);

    const preview = document.createElement('span');
    preview.className = 'chat-row-preview';
    const text = document.createElement('span');
    text.textContent = getLastMessage(chat);
    preview.append(text);
    details.append(heading, preview);
    button.append(avatar, details);
    chatList.append(button);
  });

  if (visibleChats.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'chat-empty';
    empty.textContent = translations[language].noChatsFound;
    chatList.append(empty);
  }
}

function renderConversation() {
  if (!messageList) {
    return;
  }

  const language = currentLanguage();
  const chat = chatConversations.find((conversation) => conversation.id === activeChatId);
  if (!chat) {
    document.getElementById('activeChatName').textContent = translations[language].chatsTitle;
    const status = document.getElementById('activeChatStatus');
    status.textContent = '';
    status.classList.remove('is-online');
    const avatar = document.getElementById('activeChatAvatar');
    avatar.className = 'contact-avatar';
    avatar.textContent = '';
    attachmentButton.disabled = true;
    recordVoiceButton.disabled = true;
    messageList.replaceChildren();
    const empty = document.createElement('p');
    empty.className = 'chat-empty conversation-empty';
    empty.textContent = translations[language].selectConversation;
    messageList.append(empty);
    pinnedMessageBanner.hidden = true;
    return;
  }

  const activeAvatar = document.getElementById('activeChatAvatar');
  activeAvatar.className = 'contact-avatar';
  attachmentButton.disabled = false;
  recordVoiceButton.disabled = false;
  activeAvatar.replaceChildren();
  if (chat.photo) {
    const image = document.createElement('img');
    image.src = chat.photo;
    image.alt = '';
    activeAvatar.append(image);
  } else {
    activeAvatar.textContent = getChatName(chat).slice(0, 1).toLocaleUpperCase(language);
  }
  document.getElementById('activeChatName').textContent = getChatName(chat);
  const status = document.getElementById('activeChatStatus');
  const otherMember = getOtherMember(chat);
  if (chat.type === 'group') {
    const onlineCount = chat.members.filter((member) => member.online && member.email !== currentUser?.email).length;
    status.textContent = onlineCount
      ? translations[language].groupOnlineCount.replace('{count}', String(onlineCount))
      : translations[language].groupMembersCount.replace('{count}', String(chat.members.length));
    status.classList.toggle('is-online', onlineCount > 0);
  } else {
    status.textContent = otherMember?.online
      ? translations[language].onlineStatus
      : translations[language].offlineStatus;
    status.classList.toggle('is-online', Boolean(otherMember?.online));
    activeAvatar.classList.toggle('is-online', Boolean(otherMember?.online));
  }
  const wasNearBottom = messageList.scrollHeight - messageList.scrollTop - messageList.clientHeight < 60;
  messageList.replaceChildren();

  const pinned = activeMessages.find((message) => message.pinnedAt && !message.deleted);
  pinnedMessageBanner.hidden = !pinned;
  if (pinned) {
    pinnedMessageText.textContent = pinned.body || pinned.attachmentName || translations[language].fileAttachment;
    pinnedMessageBanner.onclick = () => {
      document.getElementById(`message-${pinned.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
  }

  if (activeMessages.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'chat-empty conversation-empty';
    empty.textContent = translations[language].noMessagesYet;
    messageList.append(empty);
  }

  activeMessages.forEach((message) => {
    const row = document.createElement('div');
    row.id = `message-${message.id}`;
    row.className = `message-row ${message.mine ? 'is-sent' : 'is-received'}`;
    const bubble = document.createElement('div');
    bubble.className = `message-bubble${message.deleted ? ' is-deleted' : ''}`;
    if (chat.type === 'group' && !message.mine && !message.deleted) {
      const sender = document.createElement('strong');
      sender.className = 'message-sender';
      sender.textContent = message.senderName;
      bubble.append(sender);
    }
    if (message.deleted) {
      const text = document.createElement('p');
      text.textContent = translations[language].deletedMessage;
      bubble.append(text);
    } else if (message.kind === 'image' && message.attachmentUrl) {
      const link = document.createElement('a');
      link.className = 'message-attachment-image-link';
      link.href = message.attachmentUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const image = document.createElement('img');
      image.className = 'message-attachment-image';
      image.src = message.attachmentUrl;
      image.alt = message.attachmentName;
      image.loading = 'lazy';
      link.append(image);
      bubble.append(link);
    } else if (message.kind === 'audio' && message.attachmentUrl) {
      const audio = document.createElement('audio');
      audio.className = 'message-attachment-audio';
      audio.controls = true;
      audio.preload = 'none';
      audio.src = message.attachmentUrl;
      audio.setAttribute('aria-label', translations[language].voiceMessage);
      bubble.append(audio);
    } else if (message.kind === 'file' && message.attachmentUrl) {
      const downloadUrl = new URL(message.attachmentUrl);
      downloadUrl.searchParams.set('download', message.attachmentName || 'attachment');
      const link = document.createElement('a');
      link.className = 'message-attachment-file';
      link.href = downloadUrl.href;
      link.setAttribute('download', message.attachmentName);
      const icon = document.createElement('i');
      icon.className = 'fa-solid fa-file-arrow-down';
      icon.setAttribute('aria-hidden', 'true');
      const name = document.createElement('span');
      name.textContent = message.attachmentName;
      link.append(icon, name);
      bubble.append(link);
    } else if (!message.deleted) {
      const text = document.createElement('p');
      text.textContent = message.body || '';
      bubble.append(text);
    }
    const meta = document.createElement('span');
    meta.className = 'message-meta';
    meta.textContent = new Date(message.createdAt).toLocaleTimeString(
      language === 'ar' ? 'ar-EG' : 'en-US',
      { hour: '2-digit', minute: '2-digit' }
    );
    if (message.editedAt && !message.deleted) {
      const edited = document.createElement('span');
      edited.textContent = translations[language].editedLabel;
      meta.append(edited);
    }
    if (message.mine && !message.deleted) {
      const checks = document.createElement('i');
      checks.className = `fa-solid ${message.delivered ? 'fa-check-double' : 'fa-check'}`;
      checks.title = translations[language][message.delivered ? 'sentTwoChecks' : 'sentOneCheck'];
      checks.setAttribute('aria-label', translations[language][message.delivered ? 'sentTwoChecks' : 'sentOneCheck']);
      meta.append(checks);
    }
    bubble.append(meta);
    if (!message.deleted) {
      const actions = document.createElement('div');
      actions.className = 'message-actions';
      if (message.kind === 'text') {
        addMessageAction(actions, 'copy', 'fa-regular fa-copy', translations[language].copyMessage, message);
      }
      addMessageAction(actions, 'pin', message.pinnedAt ? 'fa-solid fa-thumbtack' : 'fa-solid fa-thumbtack',
        message.pinnedAt ? translations[language].unpinMessage : translations[language].pinMessage, message);
      if (message.mine) {
        if (message.kind === 'text') {
          addMessageAction(actions, 'edit', 'fa-regular fa-pen-to-square', translations[language].editMessage, message);
        }
        addMessageAction(actions, 'delete', 'fa-regular fa-trash-can', translations[language].deleteMessage, message);
      }
      bubble.append(actions);
    }
    row.append(bubble);
    messageList.append(row);
  });
  if (wasNearBottom) {
    messageList.scrollTop = messageList.scrollHeight;
  }
}

function createChatAvatar(chat) {
  const avatar = document.createElement('span');
  avatar.className = 'contact-avatar';
  if (chat.photo) {
    const image = document.createElement('img');
    image.src = chat.photo;
    image.alt = '';
    avatar.append(image);
  } else {
    avatar.textContent = getChatName(chat).slice(0, 1).toLocaleUpperCase(currentLanguage());
  }
  if (chat.type === 'direct' && getOtherMember(chat)?.online) {
    avatar.classList.add('is-online');
  }
  return avatar;
}

function addMessageAction(container, action, iconClass, label, message) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'message-action-button';
  button.title = label;
  button.setAttribute('aria-label', label);
  const icon = document.createElement('i');
  icon.className = iconClass;
  icon.setAttribute('aria-hidden', 'true');
  button.append(icon);
  button.addEventListener('click', () => handleMessageAction(action, message));
  container.append(button);
}

async function selectChat(chatId) {
  const chat = chatConversations.find((conversation) => conversation.id === chatId);
  if (!chat) {
    return;
  }
  activeChatId = chatId;
  editingMessageId = null;
  try {
    const result = await requestApi(`/api/chat/conversations/${encodeURIComponent(chatId)}/messages`, { method: 'GET' });
    if (activeChatId !== chatId) {
      return;
    }
    activeMessages = result.messages;
  } catch (error) {
    if (activeChatId !== chatId) {
      return;
    }
    showApiError(error);
    activeMessages = [];
  }
  renderChatList();
  renderConversation();
  messageList.scrollTop = messageList.scrollHeight;
}

function showAppLauncher() {
  window.clearInterval(chatPollTimer);
  chatPollTimer = undefined;
  discardVoiceRecording();
  editingMessageId = null;
  document.body.classList.remove('whatsapp-active');
  whatsappApp.hidden = true;
  appLauncher.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function enterWorkspace(user) {
  currentUser = user;
  dashboardEmail.textContent = user.email;
  whatsappUser.textContent = user.name || user.email;
  authWrapper.hidden = true;
  dashboard.hidden = false;
  appLauncher.hidden = false;
  whatsappApp.hidden = true;
  document.body.classList.add('dashboard-active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function loadChatContacts() {
  const result = await requestApi('/api/chat/users', { method: 'GET' });
  if (JSON.stringify(chatContacts) !== JSON.stringify(result.users)) {
    chatContacts = result.users;
    renderContactPickers();
  }
}

async function refreshConversations() {
  const result = await requestApi('/api/chat/conversations', { method: 'GET' });
  chatConversations.splice(0, chatConversations.length, ...result.conversations);
  if (!chatConversations.some((chat) => chat.id === activeChatId)) {
    activeChatId = chatConversations[0]?.id || null;
    activeMessages = [];
    editingMessageId = null;
  }
  renderChatList();
  if (editingMessageId === null || !messageList.querySelector('.message-edit-form')) {
    renderConversation();
  }
}

async function refreshActiveMessages() {
  const requestedChatId = activeChatId;
  if (!requestedChatId) {
    activeMessages = [];
    editingMessageId = null;
    renderConversation();
    return;
  }
  const result = await requestApi(`/api/chat/conversations/${encodeURIComponent(requestedChatId)}/messages`, { method: 'GET' });
  if (activeChatId !== requestedChatId) {
    return;
  }
  activeMessages = result.messages;
  if (editingMessageId === null || !messageList.querySelector('.message-edit-form')) {
    renderConversation();
  }
}

async function refreshChatWorkspace() {
  await Promise.all([loadChatContacts(), refreshConversations()]);
  await refreshActiveMessages();
}

async function updateChatPresence() {
  await requestApi('/api/chat/presence', { body: {} });
}

async function showWhatsApp() {
  appLauncher.hidden = true;
  whatsappApp.hidden = false;
  document.body.classList.add('whatsapp-active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  try {
    await Promise.all([updateChatPresence(), refreshChatWorkspace()]);
    window.clearInterval(chatPollTimer);
    chatPollTimer = window.setInterval(async () => {
      if (document.visibilityState !== 'visible' || !document.body.classList.contains('whatsapp-active')) {
        return;
      }
      try {
        await Promise.all([updateChatPresence(), loadChatContacts(), refreshConversations()]);
        await refreshActiveMessages();
      } catch (error) {
        window.clearInterval(chatPollTimer);
        chatPollTimer = undefined;
        showApiError(error);
      }
    }, 3000);
    messageInput.focus();
  } catch (error) {
    showApiError(error);
  }
}

function renderContactPickers() {
  const query = contactSearch.value.trim().toLocaleLowerCase(currentLanguage());
  const selectedMembers = new Set(
    [...groupMembersList.querySelectorAll('input:checked')].map((input) => input.value)
  );
  const contacts = chatContacts.filter((contact) =>
    `${contact.name} ${contact.email}`.toLocaleLowerCase(currentLanguage()).includes(query));
  contactPickerList.replaceChildren();
  groupMembersList.replaceChildren();
  if (contacts.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'chat-empty';
    empty.textContent = translations[currentLanguage()].noRegisteredPeople;
    contactPickerList.append(empty);
    groupMembersList.append(empty.cloneNode(true));
    return;
  }

  contacts.forEach((contact) => {
    const directButton = document.createElement('button');
    directButton.type = 'button';
    directButton.className = 'contact-picker-row';
    const avatar = document.createElement('span');
    avatar.className = `contact-avatar${contact.online ? ' is-online' : ''}`;
    avatar.textContent = contact.name.slice(0, 1).toLocaleUpperCase(currentLanguage());
    const identity = document.createElement('span');
    identity.className = 'contact-picker-identity';
    const name = document.createElement('strong');
    name.textContent = contact.name;
    const email = document.createElement('span');
    email.textContent = contact.email;
    identity.append(name, email);
    const arrow = document.createElement('i');
    arrow.className = 'fa-solid fa-chevron-left contact-picker-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    directButton.append(avatar, identity, arrow);
    directButton.addEventListener('click', () => createDirectChat(contact.email));
    contactPickerList.append(directButton);

    const memberLabel = document.createElement('label');
    memberLabel.className = 'group-member-option';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'groupMember';
    checkbox.value = contact.email;
    checkbox.checked = selectedMembers.has(contact.email);
    const memberAvatar = document.createElement('span');
    memberAvatar.className = `contact-avatar${contact.online ? ' is-online' : ''}`;
    memberAvatar.textContent = contact.name.slice(0, 1).toLocaleUpperCase(currentLanguage());
    const memberIdentity = document.createElement('span');
    memberIdentity.className = 'contact-picker-identity';
    const memberName = document.createElement('strong');
    memberName.textContent = contact.name;
    const memberEmail = document.createElement('span');
    memberEmail.textContent = contact.email;
    memberIdentity.append(memberName, memberEmail);
    memberLabel.append(checkbox, memberAvatar, memberIdentity);
    groupMembersList.append(memberLabel);
  });
}

function openChatDialog(tab = 'direct') {
  contactSearch.value = '';
  renderContactPickers();
  setChatDialogTab(tab);
  chatDialog.showModal();
}

function setChatDialogTab(tab) {
  const isGroup = tab === 'group';
  directChatPanel.hidden = isGroup;
  groupChatPanel.hidden = !isGroup;
  document.getElementById('directChatTab').classList.toggle('is-active', !isGroup);
  document.getElementById('directChatTab').setAttribute('aria-selected', String(!isGroup));
  document.getElementById('groupChatTab').classList.toggle('is-active', isGroup);
  document.getElementById('groupChatTab').setAttribute('aria-selected', String(isGroup));
  document.getElementById('chatDialogTitle').textContent = translations[currentLanguage()][isGroup ? 'groupDialogTitle' : 'newChat'];
}

async function createDirectChat(email) {
  try {
    const result = await requestApi('/api/chat/direct', { body: { email } });
    chatDialog.close();
    await refreshConversations();
    await selectChat(result.conversationId);
  } catch (error) {
    showApiError(error);
  }
}

async function resizeGroupPhoto(file) {
  if (!file) {
    groupPhotoDataUrl = null;
    groupPhotoPreview.replaceChildren();
    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-camera';
    icon.setAttribute('aria-hidden', 'true');
    groupPhotoPreview.append(icon);
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('PHOTO_TOO_LARGE');
  }
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 320 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext('2d');
  if (!context) {
    bitmap.close();
    throw new Error('IMAGE_PROCESSING_FAILED');
  }
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  groupPhotoDataUrl = canvas.toDataURL('image/jpeg', 0.78);
  if (groupPhotoDataUrl.length > 180000) {
    throw new Error('PHOTO_TOO_LARGE');
  }
  const image = document.createElement('img');
  image.src = groupPhotoDataUrl;
  image.alt = '';
  groupPhotoPreview.replaceChildren(image);
}

async function handleMessageAction(action, message) {
  if (!activeChatId) {
    return;
  }
  const endpoint = `/api/chat/conversations/${encodeURIComponent(activeChatId)}/messages/${message.id}`;
  try {
    if (action === 'copy') {
      await navigator.clipboard.writeText(message.body);
      showToast(translations[currentLanguage()].messageCopied, 'success');
    } else if (action === 'edit') {
      startInlineMessageEdit(message);
      return;
    } else if (action === 'delete') {
      if (!window.confirm(translations[currentLanguage()].confirmDeleteMessage)) {
        return;
      }
      const result = await requestApi(endpoint, { method: 'DELETE', body: {} });
      if (result.attachmentPath) {
        try {
          await supabaseFetch(
            `/storage/v1/object/${chatAttachmentBucket}/${result.attachmentPath.split('/').map(encodeURIComponent).join('/')}`,
            { method: 'DELETE', rawResponse: true }
          );
        } catch {
          // Message is already marked deleted in DB; ignore missing storage object.
        }
        signedAttachmentUrls.delete(result.attachmentPath);
      }
      showToast(translations[currentLanguage()].messageDeleted, 'success');
      await refreshActiveMessages();
      await refreshConversations();
    } else if (action === 'pin') {
      await requestApi(`${endpoint}/pin`, { body: { pinned: !message.pinnedAt } });
      showToast(translations[currentLanguage()].messagePinUpdated, 'success');
      await refreshActiveMessages();
    }
  } catch (error) {
    if (error.message === 'SERVER_UNAVAILABLE') {
      showToast(translations[currentLanguage()].messageSendFailed, 'error');
    } else {
      showApiError(error);
    }
  }
}

function startInlineMessageEdit(message) {
  const row = document.getElementById(`message-${message.id}`);
  const bubble = row?.querySelector('.message-bubble');
  if (!bubble) {
    return;
  }

  editingMessageId = message.id;
  bubble.replaceChildren();
  const form = document.createElement('form');
  form.className = 'message-edit-form';
  const input = document.createElement('textarea');
  input.value = message.body;
  input.maxLength = 4000;
  input.setAttribute('aria-label', translations[currentLanguage()].editMessage);
  const actions = document.createElement('div');
  actions.className = 'message-edit-actions';
  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.className = 'message-edit-cancel';
  cancel.textContent = translations[currentLanguage()].cancelEdit;
  cancel.addEventListener('click', () => {
    editingMessageId = null;
    renderConversation();
  });
  const save = document.createElement('button');
  save.type = 'submit';
  save.className = 'message-edit-save';
  save.textContent = translations[currentLanguage()].saveEdit;
  actions.append(cancel, save);
  form.append(input, actions);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = input.value.trim();
    if (!body) {
      input.focus();
      return;
    }
    save.disabled = true;
    try {
      await requestApi(`/api/chat/conversations/${encodeURIComponent(activeChatId)}/messages/${message.id}`, {
        method: 'PATCH',
        body: { body }
      });
      editingMessageId = null;
      showToast(translations[currentLanguage()].messageSaved, 'success');
      await refreshActiveMessages();
      await refreshConversations();
    } catch (error) {
      showApiError(error);
      save.disabled = false;
    }
  });

  bubble.append(form);
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
}

attachmentButton.addEventListener('click', () => attachmentInput.click());
attachmentInput.addEventListener('change', async () => {
  const [file] = attachmentInput.files || [];
  attachmentInput.value = '';
  await sendChatAttachment(file);
});

function discardVoiceRecording() {
  voiceRecordingCancelled = true;
  if (voiceRecorder?.state === 'recording') {
    voiceRecorder.stop();
  } else {
    voiceRecordingStream?.getTracks().forEach((track) => track.stop());
    voiceRecordingStream = null;
    voiceRecorder = null;
    voiceRecordingChunks = [];
    voiceRecordingChatId = null;
    recordVoiceButton.disabled = !activeChatId;
    recordVoiceButton.classList.remove('is-recording');
    recordVoiceButton.setAttribute('aria-label', translations[currentLanguage()].recordVoice);
    recordVoiceButton.title = translations[currentLanguage()].recordVoice;
  }
}

async function toggleVoiceRecording() {
  if (voiceRecorder?.state === 'recording') {
    voiceRecordingCancelled = false;
    voiceRecorder.stop();
    recordVoiceButton.disabled = true;
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    showToast(translations[currentLanguage()].voiceRecordingUnavailable, 'error');
    return;
  }

  const conversationId = activeChatId;
  if (!conversationId) {
    return;
  }
  recordVoiceButton.disabled = true;
  try {
    voiceRecordingStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mimeType = typeof MediaRecorder.isTypeSupported === 'function'
      ? ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4']
        .find((type) => MediaRecorder.isTypeSupported(type))
      : undefined;
    const recorder = new MediaRecorder(voiceRecordingStream, mimeType ? { mimeType } : undefined);
    voiceRecorder = recorder;
    voiceRecordingChatId = conversationId;
    voiceRecordingChunks = [];
    voiceRecordingCancelled = false;
    recorder.addEventListener('dataavailable', (event) => {
      if (event.data.size) {
        voiceRecordingChunks.push(event.data);
      }
    });
    recorder.addEventListener('stop', async () => {
      voiceRecordingStream?.getTracks().forEach((track) => track.stop());
      voiceRecordingStream = null;
      voiceRecorder = null;
      recordVoiceButton.disabled = !activeChatId;
      recordVoiceButton.classList.remove('is-recording');
      recordVoiceButton.setAttribute('aria-label', translations[currentLanguage()].recordVoice);
      recordVoiceButton.title = translations[currentLanguage()].recordVoice;
      const chunks = voiceRecordingChunks;
      const targetChatId = voiceRecordingChatId;
      const wasCancelled = voiceRecordingCancelled;
      voiceRecordingChunks = [];
      voiceRecordingChatId = null;
      voiceRecordingCancelled = false;
      if (wasCancelled || !chunks.length || !targetChatId) {
        return;
      }
      const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
      if (!blob.size) {
        return;
      }
      const extension = blob.type.includes('ogg') ? 'ogg' : blob.type.includes('mp4') ? 'm4a' : 'webm';
      await sendChatAttachment(new File([blob], `voice-message.${extension}`, { type: blob.type }), targetChatId);
    }, { once: true });
    recorder.start();
    recordVoiceButton.disabled = false;
    recordVoiceButton.classList.add('is-recording');
    recordVoiceButton.setAttribute('aria-label', translations[currentLanguage()].stopVoice);
    recordVoiceButton.title = translations[currentLanguage()].stopVoice;
  } catch (error) {
    voiceRecordingStream?.getTracks().forEach((track) => track.stop());
    voiceRecordingStream = null;
    voiceRecorder = null;
    voiceRecordingChatId = null;
    voiceRecordingChunks = [];
    recordVoiceButton.disabled = !activeChatId;
    showToast(translations[currentLanguage()].voiceRecordingUnavailable, 'error');
  }
}

recordVoiceButton.addEventListener('click', toggleVoiceRecording);

languageArabic.addEventListener('click', () => applyLanguage('ar'));
languageEnglish.addEventListener('click', () => applyLanguage('en'));
applyLanguage(localStorage.getItem('language') || 'en');
renderChatList();
renderConversation();

openWhatsAppButton.addEventListener('click', showWhatsApp);
backToAppsButton.addEventListener('click', showAppLauncher);
chatSearch.addEventListener('input', renderChatList);
document.getElementById('newChatButton').addEventListener('click', () => openChatDialog('direct'));
document.getElementById('conversationInfoButton').addEventListener('click', () => {
  const chat = chatConversations.find((conversation) => conversation.id === activeChatId);
  if (!chat) {
    return;
  }
  const memberSeparator = currentLanguage() === 'ar' ? '، ' : ', ';
  const members = chat.members.map((member) => member.name).join(memberSeparator);
  showToast(`${translations[currentLanguage()].membersListTitle}: ${members}`, 'info');
});
document.getElementById('closeChatDialog').addEventListener('click', () => chatDialog.close());
document.getElementById('directChatTab').addEventListener('click', () => setChatDialogTab('direct'));
document.getElementById('groupChatTab').addEventListener('click', () => setChatDialogTab('group'));
contactSearch.addEventListener('input', renderContactPickers);
groupPhotoInput.addEventListener('change', async () => {
  try {
    await resizeGroupPhoto(groupPhotoInput.files[0]);
  } catch (error) {
    groupPhotoInput.value = '';
    await resizeGroupPhoto(null);
    showToast(error.message === 'PHOTO_TOO_LARGE'
      ? translations[currentLanguage()].photoTooLarge
      : translations[currentLanguage()].invalidInput, 'error');
  }
});
createGroupForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = document.getElementById('groupNameInput').value.trim();
  const memberEmails = [...groupMembersList.querySelectorAll('input:checked')].map((input) => input.value);
  if (!name) {
    showToast(translations[currentLanguage()].groupNameRequired, 'error');
    return;
  }
  if (memberEmails.length === 0) {
    showToast(translations[currentLanguage()].selectAtLeastOneMember, 'error');
    return;
  }
  const submitButton = createGroupForm.querySelector('[type="submit"]');
  submitButton.disabled = true;
  try {
    const result = await requestApi('/api/chat/groups', {
      body: { name, memberEmails, photo: groupPhotoDataUrl }
    });
    chatDialog.close();
    createGroupForm.reset();
    await resizeGroupPhoto(null);
    await refreshConversations();
    await selectChat(result.conversationId);
    showToast(translations[currentLanguage()].groupCreated, 'success');
  } catch (error) {
    showApiError(error);
  } finally {
    submitButton.disabled = false;
  }
});
messageForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text || !activeChatId) {
    return;
  }
  try {
    await requestApi(`/api/chat/conversations/${encodeURIComponent(activeChatId)}/messages`, {
      body: { body: text }
    });
    messageInput.value = '';
    await refreshConversations();
    await refreshActiveMessages();
    messageInput.focus();
  } catch (error) {
    showApiError(error);
  }
});

function hideToast() {
  window.clearTimeout(toastTimeout);
  window.clearTimeout(toastHideTimeout);
  toast.classList.remove('is-visible');
  toastHideTimeout = window.setTimeout(() => {
    toast.hidden = true;
    toastAction.hidden = true;
    toastActionCallback = undefined;
    toastHideTimeout = undefined;
  }, 250);
}

function showToast(message, type = 'info', action) {
  window.clearTimeout(toastTimeout);
  window.clearTimeout(toastHideTimeout);
  toastHideTimeout = undefined;
  toast.classList.remove('is-visible', 'is-error', 'is-success', 'is-info');
  toast.classList.add(`is-${type}`);
  toastMessage.textContent = message;
  toastIcon.className = `fa-solid ${
    type === 'error' ? 'fa-circle-exclamation' :
    type === 'success' ? 'fa-circle-check' :
    'fa-circle-info'
  }`;
  toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
  toast.setAttribute('aria-live', type === 'error' ? 'assertive' : 'polite');
  toastAction.hidden = !action;
  toastAction.textContent = action?.label || '';
  toastActionCallback = action?.callback;
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add('is-visible'));
  toastTimeout = window.setTimeout(hideToast, 5000);
}

toastClose.addEventListener('click', hideToast);
toastAction.addEventListener('click', () => {
  const callback = toastActionCallback;
  hideToast();
  callback?.();
});

const apiErrorMessages = {
  INVALID_INPUT: 'invalidInput',
  EMAIL_TAKEN: 'emailAlreadyRegistered',
  SUPABASE_NOT_CONFIGURED: 'supabaseNotConfigured',
  ACCOUNT_NOT_FOUND: 'accountNotFound',
  ACCOUNT_PENDING: 'accountPending',
  WRONG_PASSWORD: 'wrongPassword',
  INVALID_CREDENTIALS: 'wrongPassword',
  AUTH_REQUIRED: 'signInRequired',
  NETWORK_OFFLINE: 'networkOffline',
  DATABASE_SETUP_REQUIRED: 'databaseSetupRequired',
  ACCOUNT_PROFILE_MISSING: 'accountProfileMissing',
  RECOVERY_FUNCTION_MISSING: 'recoveryFunctionMissing',
  RECOVERY_FUNCTION_UNAUTHORIZED: 'recoveryFunctionUnauthorized',
  RECOVERY_ORIGIN_NOT_ALLOWED: 'recoveryOriginNotAllowed',
  RECOVERY_FUNCTION_NOT_CONFIGURED: 'recoveryFunctionNotConfigured',
  RECOVERY_FUNCTION_UNAVAILABLE: 'recoveryFunctionUnavailable',
  RECOVERY_REQUIRES_PUBLISHED_SITE: 'recoveryNeedsHttps',
  SIGN_IN_REQUIRED: 'signInRequired',
  RATE_LIMITED: 'rateLimited',
  INVALID_CODE: 'invalidCode',
  CODE_EXPIRED: 'expiredCode',
  TOO_MANY_ATTEMPTS: 'tooManyCodeAttempts',
  TELEGRAM_UNAVAILABLE: 'telegramUnavailable',
  MEMBER_NOT_FOUND: 'memberNotFound',
  MESSAGE_NOT_FOUND: 'messageNotFound',
  CHAT_NOT_FOUND: 'chatNotFound',
  ATTACHMENT_TOO_LARGE: 'attachmentTooLarge',
  SERVER_ERROR: 'serverUnavailable'
};

const supabaseSessionKey = 'pi6.supabase.session';
const legacySupabaseSessionKey = 'pi5.supabase.session';
const chatAttachmentBucket = 'chat-attachments';
let supabaseConfig;
let signedAttachmentUrls = new Map();

async function getSupabaseConfig() {
  if (supabaseConfig) {
    return supabaseConfig;
  }
  supabaseConfig = {
    supabaseUrl: SUPABASE_URL.replace(/\/+$/, ''),
    supabasePublishableKey: SUPABASE_PUBLISHABLE_KEY.trim()
  };
  const validKey = supabaseConfig.supabasePublishableKey.startsWith('sb_publishable_') ||
    /^eyJ[\w-]+\.[\w-]+\.[\w-]+$/.test(supabaseConfig.supabasePublishableKey);
  if (typeof supabaseConfig.supabaseUrl !== 'string' ||
      typeof supabaseConfig.supabasePublishableKey !== 'string' ||
      !/^https:\/\/[a-z\d.-]+$/i.test(supabaseConfig.supabaseUrl) ||
      !validKey) {
    supabaseConfig = null;
    throw new Error('SUPABASE_NOT_CONFIGURED');
  }
  return supabaseConfig;
}

function readSupabaseSession() {
  for (const storage of [localStorage, sessionStorage]) {
    for (const key of [supabaseSessionKey, legacySupabaseSessionKey]) {
      try {
        const stored = storage.getItem(key);
        if (!stored) {
          continue;
        }
        const parsed = JSON.parse(stored);
        if (parsed?.access_token) {
          return { ...parsed, _persisted: storage === localStorage };
        }
      } catch {
        storage.removeItem(key);
      }
    }
  }
  return null;
}

function storeSupabaseSession(session, remember = true) {
  localStorage.removeItem(legacySupabaseSessionKey);
  sessionStorage.removeItem(legacySupabaseSessionKey);
  if (!session?.access_token) {
    localStorage.removeItem(supabaseSessionKey);
    sessionStorage.removeItem(supabaseSessionKey);
    return null;
  }
  const { _persisted, ...cleanSession } = session;
  const persist = typeof remember === 'boolean' ? remember : _persisted !== false;
  const normalized = {
    ...cleanSession,
    expires_at: cleanSession.expires_at || Math.floor(Date.now() / 1000) + Number(cleanSession.expires_in || 3600)
  };
  const targetStorage = persist ? localStorage : sessionStorage;
  const otherStorage = persist ? sessionStorage : localStorage;
  otherStorage.removeItem(supabaseSessionKey);
  targetStorage.setItem(supabaseSessionKey, JSON.stringify(normalized));
  return { ...normalized, _persisted: persist };
}

function supabaseErrorCode(error, status, { tokenRequired = false } = {}) {
  const message = `${error?.message || ''} ${error?.msg || ''} ${error?.error_description || ''} ${error?.code || ''}`.toLowerCase();
  const code = String(error?.code || '').toUpperCase();
  if (code === 'PGRST204' || code === '42703' ||
      message.includes('is_approved') && (message.includes('column') || message.includes('schema cache'))) {
    return 'DATABASE_SETUP_REQUIRED';
  }
  if (code === 'PGRST202' || code === 'PGRST205' || code === '42P01' ||
      message.includes('could not find the table') || message.includes('relation') && message.includes('does not exist')) {
    return 'DATABASE_SETUP_REQUIRED';
  }
  if (error?.code === 'P0002' || message.includes('member_not_found')) {
    return 'MEMBER_NOT_FOUND';
  }
  if (message.includes('message_not_found')) {
    return 'MESSAGE_NOT_FOUND';
  }
  if (message.includes('chat_not_found') || status === 403) {
    return 'CHAT_NOT_FOUND';
  }
  if (status === 413 || message.includes('exceed') && message.includes('size')) {
    return 'ATTACHMENT_TOO_LARGE';
  }
  if (message.includes('already registered') || message.includes('already been registered') ||
      message.includes('user_already_exists') || message.includes('email_exists')) {
    return 'EMAIL_TAKEN';
  }
  if (status === 429) {
    return 'RATE_LIMITED';
  }
  if (status === 401 && tokenRequired) {
    return 'AUTH_REQUIRED';
  }
  if (status === 401 || message.includes('invalid login credentials') ||
      message.includes('invalid_credentials') || message.includes('invalid_grant')) {
    return 'WRONG_PASSWORD';
  }
  if (message.includes('invalid input') || status === 400) {
    return 'INVALID_INPUT';
  }
  return error?.code || 'SERVER_ERROR';
}

async function refreshSupabaseSession(session) {
  if (!session?.refresh_token) {
    storeSupabaseSession(null);
    throw new Error('AUTH_REQUIRED');
  }
  if (!refreshSessionPromise) {
    refreshSessionPromise = (async () => {
      try {
        const refreshed = await supabaseFetch('/auth/v1/token?grant_type=refresh_token', {
          method: 'POST',
          body: { refresh_token: session.refresh_token },
          tokenRequired: false,
          skipAuthSession: true
        });
        return storeSupabaseSession(refreshed, session._persisted !== false);
      } catch (error) {
        if (['WRONG_PASSWORD', 'INVALID_INPUT', 'AUTH_REQUIRED'].includes(error.message)) {
          storeSupabaseSession(null);
          throw new Error('AUTH_REQUIRED');
        }
        throw error;
      } finally {
        refreshSessionPromise = null;
      }
    })();
  }
  return refreshSessionPromise;
}

async function supabaseFetch(path, {
  method = 'GET',
  body,
  tokenRequired = true,
  skipAuthSession = false,
  headers = {},
  rawResponse = false
} = {}) {
  const config = await getSupabaseConfig();
  let session = skipAuthSession ? null : readSupabaseSession();
  if (tokenRequired && !session?.access_token) {
    throw new Error('AUTH_REQUIRED');
  }
  if (tokenRequired && Number(session.expires_at || 0) * 1000 < Date.now() + 30000) {
    session = await refreshSupabaseSession(session);
  }

  const requestHeaders = {
    apikey: config.supabasePublishableKey,
    Authorization: `Bearer ${tokenRequired ? session.access_token : (!skipAuthSession && session?.access_token) || config.supabasePublishableKey}`,
    ...headers
  };
  if (body !== undefined && !(body instanceof Blob) && !(body instanceof ArrayBuffer)) {
    requestHeaders['Content-Type'] ||= 'application/json';
  }

  let response;
  try {
    response = await fetch(`${config.supabaseUrl}${path}`, {
      method,
      headers: requestHeaders,
      body: body === undefined ? undefined :
        body instanceof Blob || body instanceof ArrayBuffer ? body : JSON.stringify(body)
    });
  } catch {
    throw new Error(navigator.onLine === false ? 'NETWORK_OFFLINE' : 'SERVER_UNAVAILABLE');
  }

  if (rawResponse) {
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      if (response.status === 401 && tokenRequired) {
        storeSupabaseSession(null);
      }
      throw new Error(supabaseErrorCode(error, response.status, { tokenRequired }));
    }
    return response;
  }

  const result = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && tokenRequired) {
      storeSupabaseSession(null);
    }
    throw new Error(supabaseErrorCode(result, response.status, { tokenRequired }));
  }
  return result;
}

function normalizeSupabaseUser(user) {
  if (!user?.id || !user?.email) {
    throw new Error('AUTH_REQUIRED');
  }
  return {
    id: user.id,
    email: user.email,
    name: user.user_metadata?.full_name || user.user_metadata?.name || user.email.split('@')[0]
  };
}

async function signStorageUrl(storagePath) {
  if (!storagePath) {
    return null;
  }
  const cached = signedAttachmentUrls.get(storagePath);
  if (cached && cached.expiresAt > Date.now() + 60000) {
    return cached.url;
  }
  const result = await supabaseFetch(
    `/storage/v1/object/sign/${chatAttachmentBucket}/${storagePath.split('/').map(encodeURIComponent).join('/')}`,
    { method: 'POST', body: { expiresIn: 3600 } }
  );
  const rawSignedUrl = result?.signedURL || result?.signedUrl || '';
  if (!rawSignedUrl) {
    return null;
  }
  const config = await getSupabaseConfig();
  const normalizedPath = rawSignedUrl.startsWith('http') || rawSignedUrl.startsWith('/storage/v1/')
    ? rawSignedUrl
    : `/storage/v1${rawSignedUrl.startsWith('/') ? '' : '/'}${rawSignedUrl}`;
  const url = new URL(normalizedPath, config.supabaseUrl).href;
  signedAttachmentUrls.set(storagePath, { url, expiresAt: Date.now() + 3500000 });
  return url;
}

async function uploadStorageObject(storagePath, blob, contentType) {
  await supabaseFetch(
    `/storage/v1/object/${chatAttachmentBucket}/${storagePath.split('/').map(encodeURIComponent).join('/')}`,
    {
      method: 'POST',
      body: blob,
      headers: { 'Content-Type': contentType || 'application/octet-stream', 'x-upsert': 'false' },
      rawResponse: true
    }
  );
  return storagePath;
}

async function callTelegramRecovery(action, body) {
  if (window.location.protocol === 'file:') {
    throw new Error('RECOVERY_REQUIRES_PUBLISHED_SITE');
  }
  const config = await getSupabaseConfig();
  let response;
  try {
    response = await fetch(`${config.supabaseUrl}/functions/v1/telegram-password-reset`, {
      method: 'POST',
      headers: {
        apikey: config.supabasePublishableKey,
        Authorization: `Bearer ${config.supabasePublishableKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ action, ...body })
    });
  } catch {
    throw new Error(navigator.onLine === false ? 'NETWORK_OFFLINE' : 'RECOVERY_FUNCTION_UNAVAILABLE');
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (result.error === 'RATE_LIMITED') {
      throw new Error('RATE_LIMITED');
    }
    if (result.error === 'INVALID_CODE') {
      throw new Error('INVALID_CODE');
    }
    if (result.error === 'TELEGRAM_UNAVAILABLE') {
      throw new Error('TELEGRAM_UNAVAILABLE');
    }
    if (result.error === 'INVALID_INPUT') {
      throw new Error('INVALID_INPUT');
    }
    if (result.error === 'FUNCTION_NOT_CONFIGURED') {
      throw new Error('RECOVERY_FUNCTION_NOT_CONFIGURED');
    }
    if (result.error === 'ORIGIN_NOT_ALLOWED' || response.status === 403) {
      throw new Error('RECOVERY_ORIGIN_NOT_ALLOWED');
    }
    if (response.status === 404 || result.error === 'NOT_FOUND' || result.code === 'NOT_FOUND') {
      throw new Error('RECOVERY_FUNCTION_MISSING');
    }
    if (response.status === 401) {
      throw new Error('RECOVERY_FUNCTION_UNAUTHORIZED');
    }
    throw new Error('SERVER_ERROR');
  }
  return result;
}

async function requestApi(endpoint, { method = 'POST', body } = {}) {
  if (endpoint === '/api/auth/register') {
    const redirect = encodeURIComponent(`${window.location.origin}${window.location.pathname}`);
    const result = await supabaseFetch(`/auth/v1/signup?redirect_to=${redirect}`, {
      method: 'POST',
      tokenRequired: false,
      skipAuthSession: true,
      body: {
        email: body.email,
        password: body.password,
        data: { full_name: body.name }
      },
      headers: { 'X-Client-Info': 'pi6-workspace' }
    });
    if (result?.access_token) {
      storeSupabaseSession(result, false);
    }
    return { ok: true, user: result?.user ? normalizeSupabaseUser(result.user) : null, session: Boolean(result?.access_token) };
  }
  if (endpoint === '/api/auth/login') {
    const result = await supabaseFetch('/auth/v1/token?grant_type=password', {
      method: 'POST',
      tokenRequired: false,
      skipAuthSession: true,
      body: { email: body.email, password: body.password }
    });
    storeSupabaseSession(result, Boolean(rememberMe?.checked));
    await ensureAccountApproved(result.user?.id);
    return { ok: true, user: normalizeSupabaseUser(result.user) };
  }
  if (endpoint === '/api/auth/me') {
    const user = await supabaseFetch('/auth/v1/user');
    await ensureAccountApproved(user.id);
    return { ok: true, user: normalizeSupabaseUser(user) };
  }
  if (endpoint === '/api/auth/logout') {
    try {
      await supabaseFetch('/auth/v1/logout', { method: 'POST' });
    } catch {
      // Ignore remote logout failures when clearing local session.
    } finally {
      storeSupabaseSession(null);
    }
    return { ok: true };
  }
  if (endpoint === '/api/auth/recovery/request') {
    return callTelegramRecovery('request', { email: body.email });
  }
  if (endpoint === '/api/auth/recovery/verify') {
    return callTelegramRecovery('verify', body);
  }
  if (endpoint === '/api/auth/recovery/reset') {
    return callTelegramRecovery('reset', body);
  }
  if (endpoint === '/api/chat/presence') {
    await supabaseFetch('/rest/v1/rpc/refresh_chat_presence', { method: 'POST', body: {} });
    return { ok: true };
  }
  if (endpoint === '/api/chat/users') {
    const query = new URLSearchParams({
      select: 'id,email,name,chat_presence(last_seen_at)',
      id: `neq.${currentUser.id}`,
      order: 'name.asc',
      limit: '500'
    });
    const users = await supabaseFetch(`/rest/v1/profiles?${query}`);
    return {
      ok: true,
      users: users.map((user) => ({
        ...user,
        online: Boolean((Array.isArray(user.chat_presence)
          ? user.chat_presence
          : user.chat_presence ? [user.chat_presence] : []).some((presence) =>
          Date.now() - Date.parse(presence.last_seen_at) < 25000))
      }))
    };
  }
  if (endpoint === '/api/chat/conversations') {
    const conversations = await supabaseFetch('/rest/v1/rpc/chat_conversation_list', { method: 'POST', body: {} });
    await Promise.all(conversations.map(async (conversation) => {
      conversation.photo = conversation.photoPath ? await signStorageUrl(conversation.photoPath) : null;
    }));
    return { ok: true, conversations };
  }

  const messagesRoute = endpoint.match(/^\/api\/chat\/conversations\/([^/]+)\/messages(?:\/([^/]+)(?:\/(pin|attachment))?)?$/);
  if (messagesRoute) {
    const [, encodedConversationId, messageId, action] = messagesRoute;
    const conversationId = decodeURIComponent(encodedConversationId);
    if (!messageId && method === 'POST') {
      await supabaseFetch('/rest/v1/messages', {
        method: 'POST',
        body: {
          conversation_id: conversationId,
          sender_id: currentUser.id,
          body: body.body,
          message_kind: 'text'
        },
        headers: { Prefer: 'return=minimal' }
      });
      return { ok: true };
    }
    if (!messageId && method === 'GET') {
      const messages = await supabaseFetch('/rest/v1/rpc/chat_messages_for', {
        method: 'POST',
        body: { target_conversation: conversationId }
      });
      await Promise.all(messages.map(async (message) => {
        message.attachmentUrl = message.storagePath ? await signStorageUrl(message.storagePath) : null;
      }));
      return { ok: true, messages };
    }
    if (action === 'pin') {
      await supabaseFetch('/rest/v1/rpc/pin_chat_message', {
        method: 'POST',
        body: {
          target_conversation: conversationId,
          target_message: Number(messageId),
          should_pin: Boolean(body.pinned)
        }
      });
      return { ok: true };
    }
    if (method === 'PATCH') {
      await supabaseFetch('/rest/v1/rpc/edit_chat_message', {
        method: 'POST',
        body: {
          target_conversation: conversationId,
          target_message: Number(messageId),
          new_body: body.body
        }
      });
      return { ok: true };
    }
    if (method === 'DELETE') {
      const attachmentPath = await supabaseFetch('/rest/v1/rpc/delete_chat_message', {
        method: 'POST',
        body: { target_conversation: conversationId, target_message: Number(messageId) }
      });
      return { ok: true, attachmentPath };
    }
  }
  if (endpoint === '/api/chat/direct') {
    const conversationId = await supabaseFetch('/rest/v1/rpc/create_direct_chat', {
      method: 'POST',
      body: { target_email: body.email }
    });
    return { ok: true, conversationId };
  }
  if (endpoint === '/api/chat/groups') {
    let photoPath = null;
    if (body.photo) {
      const blob = await fetch(body.photo).then((response) => response.blob());
      photoPath = `groups/${currentUser.id}/${crypto.randomUUID()}.jpg`;
      await uploadStorageObject(photoPath, blob, 'image/jpeg');
    }
    const conversationId = await supabaseFetch('/rest/v1/rpc/create_group_chat', {
      method: 'POST',
      body: { group_name: body.name, member_emails: body.memberEmails, group_photo_path: photoPath }
    });
    return { ok: true, conversationId };
  }
  throw new Error('NOT_FOUND');
}

async function ensureAccountApproved(userId) {
  const query = new URLSearchParams({
    select: 'is_approved',
    id: `eq.${userId}`,
    limit: '1'
  });
  try {
    const profiles = await supabaseFetch(`/rest/v1/profiles?${query}`);
    if (profiles[0]?.is_approved === true) {
      return;
    }
    if (!profiles.length) {
      throw new Error('ACCOUNT_PROFILE_MISSING');
    }
    throw new Error('ACCOUNT_PENDING');
  } catch (error) {
    if (error.message !== 'ACCOUNT_PENDING') {
      throw error;
    }
    try {
      await supabaseFetch('/auth/v1/logout', { method: 'POST' });
    } catch {
      // Ignore logout failure while rejecting unapproved account.
    } finally {
      storeSupabaseSession(null);
    }
    throw error;
  }
}

async function uploadChatAttachment(file, conversationId) {
  const config = await getSupabaseConfig();
  const safeName = Array.from(file.name || 'attachment')
    .map((character) => /[\w.-]/.test(character) ? character : '_').join('').slice(0, 100);
  const path = `${conversationId}/${crypto.randomUUID()}/${safeName || 'attachment'}`;
  await uploadStorageObject(path, file, file.type || 'application/octet-stream');
  const safeImage = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp', 'image/avif'].includes(file.type);
  const isAudio = file.type.startsWith('audio/');
  try {
    await supabaseFetch('/rest/v1/messages', {
      method: 'POST',
      body: {
        conversation_id: conversationId,
        sender_id: currentUser.id,
        message_kind: safeImage ? 'image' : isAudio ? 'audio' : 'file',
        attachment_name: file.name || 'attachment',
        attachment_type: file.type || 'application/octet-stream',
        attachment_size: file.size,
        storage_path: path
      },
      headers: { Prefer: 'return=minimal' }
    });
  } catch (error) {
    await supabaseFetch(`/storage/v1/object/${chatAttachmentBucket}/${path.split('/').map(encodeURIComponent).join('/')}`, {
      method: 'DELETE',
      rawResponse: true
    }).catch(() => {});
    throw error;
  }
  return { ok: true, projectUrl: config.supabaseUrl };
}

async function sendChatAttachment(file, conversationId = activeChatId) {
  if (!file || !conversationId) {
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showToast(translations[currentLanguage()].attachmentTooLarge, 'error');
    return;
  }
  try {
    await uploadChatAttachment(file, conversationId);
    await refreshConversations();
    await refreshActiveMessages();
  } catch (error) {
    showApiError(error);
  }
}

function showApiError(error) {
  const dictionary = translations[document.documentElement.lang];
  const messageKey = apiErrorMessages[error.message] || 'serverUnavailable';
  showToast(dictionary[messageKey], 'error');
}

function openPasswordReset(email = '') {
  resetEmail.value = email;
  recoveryCodeRequested = false;
  recoveryResetCode = '';
  resetCode.value = '';
  resetCode.disabled = true;
  recoveryNotice.hidden = true;
  resendRecoveryCode.hidden = true;
  verifySubmit.textContent = translations[document.documentElement.lang].sendRecoveryCode;
  showLogin();
  loginPanel.classList.add('is-resetting');
  resetEmail.focus();
}

function openSignup(email = '') {
  document.getElementById('signupEmail').value = email;
  authCard.classList.add('flipped');
  toSignup.classList.add('switch-circle-active');
  document.getElementById('signupName').focus();
}

document.querySelectorAll('form').forEach((form) => {
  form.addEventListener('invalid', (e) => {
    e.preventDefault();
    const text = translations[currentLanguage()];
    showToast(e.target === resetCode
      ? text.recoveryCodeFormat
      : text.formValidationError, 'error');
  }, true);
});

// Apply saved theme on page load
function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  themeIcon.classList.toggle('fa-sun', isDark);
  themeIcon.classList.toggle('fa-moon', !isDark);
  localStorage.setItem('themeMode', isDark ? 'dark' : 'light');
}

const savedTheme = localStorage.getItem('themeMode');
if (savedTheme === 'dark') {
  applyTheme(true);
} else if (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  applyTheme(true);
}

themeToggle.addEventListener('click', () => {
  const isCurrentlyDark = document.body.classList.contains('dark-mode');
  applyTheme(!isCurrentlyDark);
});

// Flip between Login and Create Account panels
toSignup.addEventListener('click', () => {
  authCard.classList.add('flipped');
  toSignup.classList.add('switch-circle-active');
});

toLogin.addEventListener('click', () => {
  authCard.classList.remove('flipped');
  toSignup.classList.remove('switch-circle-active');
});

// Toggle password visibility
function setupPasswordToggle(toggleBtn, inputField) {
  toggleBtn.addEventListener('click', () => {
    const isPassword = inputField.type === 'password';
    inputField.type = isPassword ? 'text' : 'password';

    const icon = toggleBtn.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-eye', !isPassword);
      icon.classList.toggle('fa-eye-slash', isPassword);
    }
  });
}

setupPasswordToggle(toggleLoginPass, loginPassword);
setupPasswordToggle(toggleSignupPass, signupPassword);
setupPasswordToggle(document.getElementById('toggleConfirmSignupPass'), document.getElementById('confirmPassword'));
setupPasswordToggle(document.getElementById('toggleNewPass'), newPassword);
setupPasswordToggle(document.getElementById('toggleConfirmNewPass'), confirmNewPassword);

function showLogin() {
  loginPanel.classList.remove('is-resetting');
  verifyStep.hidden = false;
  newPasswordStep.hidden = true;
  newPassword.disabled = true;
  confirmNewPassword.disabled = true;
  recoveryCodeRequested = false;
  recoveryResetCode = '';
  recoveryNotice.hidden = true;
  resetCode.value = '';
  resetCode.disabled = true;
  resendRecoveryCode.hidden = true;
  verifySubmit.dataset.i18n = 'sendRecoveryCode';
  verifySubmit.textContent = translations[document.documentElement.lang].sendRecoveryCode;
  newPassword.value = '';
  confirmNewPassword.value = '';
}

forgotPassword.addEventListener('click', (e) => {
  e.preventDefault();
  openPasswordReset(document.getElementById('loginEmail').value.trim());
});

backToLogin.addEventListener('click', showLogin);
backToLoginAfterReset.addEventListener('click', showLogin);

resetCode.addEventListener('input', () => {
  const normalized = resetCode.value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0))
    .replace(/\D/g, '')
    .slice(0, 4);
  if (resetCode.value !== normalized) {
    resetCode.value = normalized;
  }
});

verifyForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = resetEmail.value.trim().toLowerCase();
  const code = resetCode.value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0));
  const submitButton = verifyForm.querySelector('[type="submit"]');
  submitButton.disabled = true;
  try {
    if (!recoveryCodeRequested) {
      await requestApi('/api/auth/recovery/request', { body: { email } });
      recoveryCodeRequested = true;
      recoveryNotice.hidden = false;
      resetCode.disabled = false;
      resendRecoveryCode.hidden = false;
      verifySubmit.dataset.i18n = 'verifyCode';
      verifySubmit.textContent = translations[currentLanguage()].verifyCode;
      showToast(translations[currentLanguage()].codeSentToAdmin, 'info');
    } else {
      if (!/^\d{4}$/.test(code)) {
        showToast(code ? translations[currentLanguage()].recoveryCodeFormat :
          translations[currentLanguage()].recoveryCodeRequired, 'error');
        resetCode.focus();
        return;
      }
      resetCode.value = code;
      await requestApi('/api/auth/recovery/verify', {
        body: { email, code }
      });
      recoveryResetCode = code;
      verifyStep.hidden = true;
      newPasswordStep.hidden = false;
      newPassword.disabled = false;
      confirmNewPassword.disabled = false;
      newPassword.focus();
    }
  } catch (error) {
    showApiError(error);
  } finally {
    submitButton.disabled = false;
  }
});

resendRecoveryCode.addEventListener('click', async () => {
  const button = resendRecoveryCode;
  button.disabled = true;
  try {
    await requestApi('/api/auth/recovery/request', {
      body: { email: resetEmail.value.trim().toLowerCase() }
    });
    resetCode.value = '';
    recoveryCodeRequested = true;
    verifySubmit.dataset.i18n = 'verifyCode';
    verifySubmit.textContent = translations[currentLanguage()].verifyCode;
    showToast(translations[currentLanguage()].codeSentToAdmin, 'info');
  } catch (error) {
    showApiError(error);
  } finally {
    button.disabled = false;
  }
});

resetPasswordForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (newPassword.value !== confirmNewPassword.value) {
    showToast(translations[document.documentElement.lang].passwordMismatch, 'error');
    confirmNewPassword.focus();
    return;
  }

  const submitButton = resetPasswordForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  try {
    if (recoveryResetCode) {
      await requestApi('/api/auth/recovery/reset', {
        body: {
          email: resetEmail.value.trim().toLowerCase(),
          code: recoveryResetCode,
          password: newPassword.value
        }
      });
    } else {
      await supabaseFetch('/auth/v1/user', {
        method: 'PUT',
        body: { password: newPassword.value }
      });
    }
    if (resetEmail.value.trim()) {
      document.getElementById('loginEmail').value = resetEmail.value.trim();
    }
    showLogin();
    storeSupabaseSession(null);
    showToast(translations[currentLanguage()].passwordResetSuccess, 'success');
  } catch (error) {
    showApiError(error);
  } finally {
    submitButton.disabled = false;
  }
});

// Handle Login form submission
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = loginPassword.value;
  const text = translations[document.documentElement.lang];
  const submitButton = loginForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  try {
    const result = await requestApi('/api/auth/login', {
      body: { email, password }
    });
    enterWorkspace(result.user);
  } catch (error) {
    const messageKey = apiErrorMessages[error.message];
    if (messageKey === 'accountNotFound') {
      showToast(text.accountNotFound, 'error', {
        label: text.createAccountAction,
        callback: () => openSignup(email)
      });
    } else if (messageKey === 'wrongPassword') {
      showToast(text.wrongPassword, 'error', {
        label: text.forgotPasswordAction,
        callback: () => openPasswordReset(email)
      });
    } else {
      showApiError(error);
    }
  } finally {
    submitButton.disabled = false;
  }
});

logoutButton.addEventListener('click', async () => {
  try {
    await requestApi('/api/auth/logout');
    window.clearInterval(chatPollTimer);
    chatPollTimer = undefined;
    discardVoiceRecording();
    editingMessageId = null;
    signedAttachmentUrls.clear();
    chatSearch.value = '';
    dashboard.hidden = true;
    whatsappApp.hidden = true;
    appLauncher.hidden = false;
    authWrapper.hidden = false;
    document.body.classList.remove('dashboard-active', 'whatsapp-active');
    currentUser = null;
    activeChatId = null;
    activeMessages = [];
    chatConversations.splice(0);
    chatContacts = [];
    loginPassword.value = '';
    loginPassword.focus();
  } catch (error) {
    showApiError(error);
  }
});

// Handle Signup form submission
signupForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim().toLowerCase();
  const pass = signupPassword.value;
  const confirmPass = document.getElementById('confirmPassword').value;
  const text = translations[document.documentElement.lang];
  const submitButton = signupForm.querySelector('button[type="submit"]');

  if (pass !== confirmPass) {
    showToast(text.passwordMismatch, 'error');
    return;
  }

  submitButton.disabled = true;
  try {
    const result = await requestApi('/api/auth/register', {
      body: { name, email, password: pass }
    });
    signupPassword.value = '';
    document.getElementById('confirmPassword').value = '';
    if (result.session && result.user) {
      await requestApi('/api/auth/logout');
    }
    toLogin.click();
    document.getElementById('loginEmail').value = email;
    showToast(text.accountCreated, 'success');
  } catch (error) {
    if (error.message === 'EMAIL_TAKEN') {
      showToast(text.emailAlreadyRegistered, 'error', {
        label: text.signInAction,
        callback: () => {
          toLogin.click();
          document.getElementById('loginEmail').value = email;
          document.getElementById('loginPassword').focus();
        }
      });
    } else {
      showApiError(error);
    }
  } finally {
    submitButton.disabled = false;
  }
});

async function restoreSession() {
  if (!['http:', 'https:'].includes(window.location.protocol)) {
    return;
  }

  try {
    const authParams = new URLSearchParams(window.location.hash.slice(1));
    const authError = authParams.get('error');
    if (authError) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      const errorCode = authParams.get('error_code');
      const key = errorCode === 'otp_expired' ? 'expiredCode' : 'signInRequired';
      showToast(translations[currentLanguage()][key], 'error');
      return;
    }
    const accessToken = authParams.get('access_token');
    const recoveryLink = authParams.get('type') === 'recovery';
    if (accessToken) {
      storeSupabaseSession({
        access_token: accessToken,
        refresh_token: authParams.get('refresh_token'),
        expires_in: Number(authParams.get('expires_in') || 3600),
        token_type: authParams.get('token_type') || 'bearer'
      });
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      if (recoveryLink) {
        openPasswordReset();
        verifyStep.hidden = true;
        newPasswordStep.hidden = false;
        newPassword.disabled = false;
        confirmNewPassword.disabled = false;
        showToast(translations[currentLanguage()].recoveryLinkReady, 'info');
        newPassword.focus();
        return;
      }
    }
    const result = await requestApi('/api/auth/me', { method: 'GET' });
    enterWorkspace(result.user);
  } catch (error) {
    if (error.message === 'ACCOUNT_PENDING') {
      showApiError(error);
    } else if (error.message !== 'AUTH_REQUIRED') {
      showApiError(error);
    }
  }
}

restoreSession();