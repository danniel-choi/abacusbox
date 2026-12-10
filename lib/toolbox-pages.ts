import type { ToolboxTool } from "@/components/ToolboxClient";

export const TOOLBOX_SLUGS = [
  "image-tools",
  "json-formatter",
  "text-counter",
  "letter-case",
  "drawing-board",
  "youtube-thumbnail",
  "image-metadata",
  "developer-tools",
  "audio-converter"
] as const;

export type ToolboxSlug = (typeof TOOLBOX_SLUGS)[number];
export type ToolboxSeoLocale = "ko" | "en" | "ja";
export type ToolboxFeature = { parent: ToolboxSlug; imageTool?: "compress" | "resize" | "crop"; title: string; description: string; keywords: string[] };

export const TOOLBOX_FEATURES = [
  "compress", "resize", "crop", "format", "count", "draw", "extract", "inspect", "jwt-decoder", "timestamp-converter", "encoder", "convert"
] as const;
export type ToolboxFeatureSlug = (typeof TOOLBOX_FEATURES)[number];

export const toolboxFeatures: Record<ToolboxSeoLocale, Record<ToolboxFeatureSlug, ToolboxFeature>> = {
  ko: {
    compress: { parent: "image-tools", imageTool: "compress", title: "이미지 압축", description: "이미지 품질과 최대 너비를 조절해 파일 용량을 줄이는 브라우저 기반 이미지 압축 도구입니다.", keywords: ["이미지 압축", "사진 용량 줄이기", "JPG 용량 줄이기"] },
    resize: { parent: "image-tools", imageTool: "resize", title: "이미지 크기 조절", description: "이미지의 가로·세로 크기를 픽셀 또는 센티미터 기준으로 변경하는 무료 리사이즈 도구입니다.", keywords: ["이미지 크기 조절", "사진 사이즈 변경", "이미지 리사이즈"] },
    crop: { parent: "image-tools", imageTool: "crop", title: "이미지 자르기", description: "이미지 가운데를 원하는 비율로 자르고 JPG, PNG, WebP로 저장하는 브라우저 도구입니다.", keywords: ["이미지 자르기", "사진 자르기", "이미지 크롭"] },
    format: { parent: "json-formatter", title: "JSON 포맷터·압축", description: "JSON 문법을 확인하고 보기 좋게 정리하거나 한 줄로 압축합니다.", keywords: ["JSON 포맷터", "JSON 정리", "JSON 압축"] },
    count: { parent: "text-counter", title: "글자 수·단어 수 세기", description: "텍스트의 글자 수, 단어 수, 줄 수와 UTF-8 바이트를 확인합니다.", keywords: ["글자수 세기", "단어수 세기", "텍스트 카운터"] },
    draw: { parent: "drawing-board", title: "온라인 브라우저 그림판", description: "펜, 도형, 화살표와 텍스트로 그림과 주석을 만들고 이미지로 저장합니다.", keywords: ["온라인 그림판", "브라우저 그림판", "웹 그림판"] },
    extract: { parent: "youtube-thumbnail", title: "유튜브 썸네일 추출", description: "유튜브 영상 URL에서 공개된 해상도별 썸네일을 확인하고 저장합니다.", keywords: ["유튜브 썸네일 추출", "유튜브 썸네일 저장"] },
    inspect: { parent: "image-metadata", title: "이미지 크기·메타데이터 확인", description: "이미지 파일의 형식, 용량, 픽셀 크기와 방향을 확인합니다.", keywords: ["이미지 정보 확인", "사진 크기 확인", "이미지 메타데이터"] },
    "jwt-decoder": { parent: "developer-tools", title: "JWT 디코더", description: "JWT의 헤더와 페이로드를 브라우저에서 확인합니다. 서명 검증은 제공하지 않습니다.", keywords: ["JWT 디코더", "JWT 헤더 확인", "JWT 페이로드"] },
    "timestamp-converter": { parent: "developer-tools", title: "Unix Timestamp 변환기", description: "Unix timestamp와 날짜·시간을 서로 변환하는 개발자 도구입니다.", keywords: ["Unix timestamp 변환", "타임스탬프 변환", "날짜 timestamp"] },
    encoder: { parent: "developer-tools", title: "Base64·URL 인코더", description: "문자열을 Base64 또는 URL 형식으로 인코딩하고 디코딩합니다.", keywords: ["Base64 인코더", "URL 인코더", "Base64 디코더"] },
    convert: { parent: "audio-converter", title: "MP4·영상 MP3 변환", description: "직접 보유하거나 변환 권한이 있는 영상 파일의 오디오를 MP3로 변환합니다.", keywords: ["MP4 MP3 변환", "영상 MP3 변환", "오디오 추출"] }
  },
  en: {
    compress: { parent: "image-tools", imageTool: "compress", title: "Image Compressor", description: "Reduce image file size by adjusting quality and maximum width directly in your browser.", keywords: ["image compressor", "reduce photo size", "JPG compressor"] },
    resize: { parent: "image-tools", imageTool: "resize", title: "Image Resizer", description: "Change image width and height in pixels or centimeters with a browser-based resizer.", keywords: ["image resizer", "resize photo", "change image dimensions"] },
    crop: { parent: "image-tools", imageTool: "crop", title: "Image Cropper", description: "Crop an image to a chosen aspect ratio and save it as JPG, PNG, or WebP.", keywords: ["image cropper", "crop photo", "image crop tool"] },
    format: { parent: "json-formatter", title: "JSON Formatter and Minifier", description: "Validate, format, and minify JSON directly in your browser.", keywords: ["JSON formatter", "JSON minifier", "JSON validator"] },
    count: { parent: "text-counter", title: "Character and Word Counter", description: "Count characters, words, lines, spaces, and UTF-8 bytes in text.", keywords: ["character counter", "word counter", "text counter"] },
    draw: { parent: "drawing-board", title: "Online Browser Drawing Board", description: "Draw with pens, shapes, arrows, and text, then save your annotation as an image.", keywords: ["online drawing board", "browser paint", "web drawing tool"] },
    extract: { parent: "youtube-thumbnail", title: "YouTube Thumbnail Extractor", description: "View and save publicly available YouTube thumbnails in multiple resolutions.", keywords: ["YouTube thumbnail extractor", "YouTube thumbnail saver"] },
    inspect: { parent: "image-metadata", title: "Image Size and Metadata Checker", description: "Inspect an image file's format, size, pixel dimensions, and orientation.", keywords: ["image metadata", "image size checker", "photo dimensions"] },
    "jwt-decoder": { parent: "developer-tools", title: "JWT Decoder", description: "Inspect JWT headers and payloads in your browser. Signature verification is not provided.", keywords: ["JWT decoder", "JWT header", "JWT payload"] },
    "timestamp-converter": { parent: "developer-tools", title: "Unix Timestamp Converter", description: "Convert Unix timestamps to dates and dates back to Unix timestamps.", keywords: ["Unix timestamp converter", "timestamp to date", "date timestamp"] },
    encoder: { parent: "developer-tools", title: "Base64 and URL Encoder", description: "Encode and decode strings as Base64 or URL-encoded values in your browser.", keywords: ["Base64 encoder", "URL encoder", "Base64 decoder"] },
    convert: { parent: "audio-converter", title: "MP4 and Video to MP3 Converter", description: "Convert audio from video files you own or have permission to convert into MP3.", keywords: ["MP4 to MP3", "video to MP3", "audio extractor"] }
  },
  ja: {
    compress: { parent: "image-tools", imageTool: "compress", title: "画像圧縮", description: "画質と最大幅を調整して画像のファイル容量をブラウザで小さくします。", keywords: ["画像圧縮", "写真容量削減", "JPG圧縮"] },
    resize: { parent: "image-tools", imageTool: "resize", title: "画像リサイズ", description: "画像の幅と高さをピクセルまたはセンチメートル単位で変更します。", keywords: ["画像リサイズ", "写真サイズ変更", "画像寸法"] },
    crop: { parent: "image-tools", imageTool: "crop", title: "画像トリミング", description: "画像を指定した比率でトリミングし、JPG・PNG・WebPで保存します。", keywords: ["画像トリミング", "写真切り抜き", "画像クロップ"] },
    format: { parent: "json-formatter", title: "JSON整形・圧縮", description: "JSONの構文を確認し、読みやすく整形または圧縮します。", keywords: ["JSON整形", "JSON圧縮", "JSON検証"] },
    count: { parent: "text-counter", title: "文字数・単語数カウンター", description: "文字数、単語数、行数、空白、UTF-8バイト数を確認します。", keywords: ["文字数カウンター", "単語数", "テキストカウンター"] },
    draw: { parent: "drawing-board", title: "ブラウザお絵描きボード", description: "ペン、図形、矢印、テキストで描画し、画像として保存できます。", keywords: ["オンラインお絵描き", "ブラウザペイント", "描画ツール"] },
    extract: { parent: "youtube-thumbnail", title: "YouTubeサムネイル抽出", description: "YouTube動画の公開サムネイルを解像度別に確認して保存できます。", keywords: ["YouTubeサムネイル", "サムネイル抽出"] },
    inspect: { parent: "image-metadata", title: "画像サイズ・メタデータ確認", description: "画像の形式、容量、ピクセルサイズ、向きを確認します。", keywords: ["画像メタデータ", "画像サイズ確認", "写真寸法"] },
    "jwt-decoder": { parent: "developer-tools", title: "JWTデコーダー", description: "JWTのヘッダーとペイロードをブラウザで確認します。署名検証には対応していません。", keywords: ["JWTデコーダー", "JWTヘッダー", "JWTペイロード"] },
    "timestamp-converter": { parent: "developer-tools", title: "Unix Timestamp変換", description: "Unix timestampと日付・時刻を相互に変換します。", keywords: ["Unix timestamp変換", "タイムスタンプ変換"] },
    encoder: { parent: "developer-tools", title: "Base64・URLエンコーダー", description: "文字列をBase64またはURL形式にエンコード・デコードします。", keywords: ["Base64エンコーダー", "URLエンコーダー"] },
    convert: { parent: "audio-converter", title: "MP4・動画からMP3へ変換", description: "所有または変換許可のある動画ファイルの音声をMP3に変換します。", keywords: ["MP4 MP3変換", "動画 MP3変換", "音声抽出"] }
  }
};

type ToolboxCopy = {
  active: ToolboxTool;
  title: string;
  description: string;
  keywords: string[];
};

export const toolboxPages: Record<ToolboxSeoLocale, Record<ToolboxSlug, ToolboxCopy>> = {
  ko: {
    "image-tools": { active: "image", title: "이미지 압축·리사이즈·변환", description: "이미지를 브라우저에서 압축하고 크기를 조절하며 JPG, PNG, WebP로 변환하는 무료 웹툴입니다.", keywords: ["이미지 압축", "이미지 리사이즈", "JPG 변환", "PNG 변환", "WebP 변환"] },
    "json-formatter": { active: "json", title: "JSON 정리 도구", description: "JSON 문법을 확인하고 보기 좋게 정리하거나 용량을 줄여 압축하는 무료 웹툴입니다.", keywords: ["JSON 정리", "JSON 포맷터", "JSON 검사", "JSON 압축"] },
    "text-counter": { active: "text", title: "텍스트 글자 수 세기", description: "입력한 텍스트의 글자 수, 공백 제외 글자 수, 단어 수와 줄 수를 바로 확인하는 무료 웹툴입니다.", keywords: ["글자 수 세기", "글자수 계산기", "단어 수 세기", "텍스트 카운터"] },
    "letter-case": { active: "case", title: "영어 대문자·소문자 변환", description: "영어 문자를 대문자, 소문자, 단어 첫 글자 대문자와 문장형으로 변환하는 무료 웹툴입니다.", keywords: ["영어 대문자 소문자 변환", "대문자 변환", "소문자 변환", "영어 대소문자"] },
    "drawing-board": { active: "drawing", title: "브라우저 그림판", description: "설치 없이 브라우저에서 펜, 도형, 텍스트로 그림과 주석을 만들고 PNG로 저장하는 무료 그림판입니다.", keywords: ["온라인 그림판", "브라우저 그림판", "웹 그림판", "그림판 PNG 저장"] },
    "youtube-thumbnail": { active: "youtube", title: "유튜브 썸네일 추출", description: "유튜브 영상 URL을 입력해 공개된 해상도별 썸네일을 확인하고 저장하는 무료 웹툴입니다.", keywords: ["유튜브 썸네일 추출", "유튜브 썸네일 다운로드", "유튜브 이미지 추출"] },
    "image-metadata": { active: "metadata", title: "이미지 정보 확인", description: "이미지 파일의 가로·세로 크기, 비율과 파일 용량을 브라우저에서 확인하는 무료 웹툴입니다.", keywords: ["이미지 크기 확인", "이미지 용량 확인", "사진 비율 확인", "이미지 메타데이터"] },
    "developer-tools": { active: "developer", title: "전문가용 개발자 도구", description: "JWT 헤더·페이로드 확인, Unix timestamp 변환, Base64·URL 인코딩을 브라우저에서 처리하는 무료 개발자 도구입니다.", keywords: ["JWT 디코더", "Unix timestamp 변환", "Base64 인코더", "URL 인코더", "개발자 도구"] },
    "audio-converter": { active: "audio", title: "MP4·영상 파일 MP3 변환", description: "직접 보유하거나 변환 권한이 있는 MP4·WebM·MOV 파일의 오디오 트랙을 브라우저에서 MP3로 변환하는 무료 웹툴입니다.", keywords: ["MP4 MP3 변환", "영상 MP3 변환", "동영상 음원 추출", "WebM MP3 변환", "오디오 추출"] }
  },
  en: {
    "image-tools": { active: "image", title: "Image Compressor, Resizer & Converter", description: "Compress, resize, crop, and convert images to JPG, PNG, or WebP directly in your browser.", keywords: ["image compressor", "image resizer", "JPG converter", "PNG converter", "WebP converter"] },
    "json-formatter": { active: "json", title: "JSON Formatter and Minifier", description: "Validate, format, and minify JSON in your browser with a free developer tool.", keywords: ["JSON formatter", "JSON validator", "JSON minifier", "JSON beautifier"] },
    "text-counter": { active: "text", title: "Character and Word Counter", description: "Count characters, words, lines, spaces, and UTF-8 bytes in text instantly.", keywords: ["character counter", "word counter", "text counter", "line counter"] },
    "letter-case": { active: "case", title: "English Letter Case Converter", description: "Convert English text to uppercase, lowercase, title case, or sentence case in your browser.", keywords: ["letter case converter", "uppercase converter", "lowercase converter", "title case"] },
    "drawing-board": { active: "drawing", title: "Online Browser Drawing Board", description: "Draw, annotate, add shapes and text, then save your work as PNG directly in the browser.", keywords: ["online drawing board", "browser paint", "web drawing tool", "PNG drawing"] },
    "youtube-thumbnail": { active: "youtube", title: "YouTube Thumbnail Extractor", description: "Enter a YouTube video URL to view and save publicly available thumbnails in different resolutions.", keywords: ["YouTube thumbnail extractor", "YouTube thumbnail downloader", "YouTube image extractor"] },
    "image-metadata": { active: "metadata", title: "Image Metadata and Size Checker", description: "Check an image file's dimensions, aspect ratio, format, orientation, and file size in your browser.", keywords: ["image size checker", "image dimensions", "photo aspect ratio", "image metadata"] },
    "developer-tools": { active: "developer", title: "Developer Utility Tools", description: "Decode JWT headers and payloads, convert Unix timestamps, and encode or decode Base64 and URLs in your browser.", keywords: ["JWT decoder", "Unix timestamp converter", "Base64 encoder", "URL encoder", "developer tools"] },
    "audio-converter": { active: "audio", title: "MP4 and Video to MP3 Converter", description: "Convert audio from MP4, WebM, MOV, and M4A files you own or have permission to convert directly in your browser.", keywords: ["MP4 to MP3 converter", "video to MP3", "audio extractor", "WebM to MP3"] }
  },
  ja: {
    "image-tools": { active: "image", title: "画像圧縮・リサイズ・変換", description: "画像をブラウザで圧縮、リサイズ、トリミングし、JPG・PNG・WebPに変換できます。", keywords: ["画像圧縮", "画像リサイズ", "JPG変換", "PNG変換", "WebP変換"] },
    "json-formatter": { active: "json", title: "JSON整形・圧縮ツール", description: "JSONの構文を確認し、読みやすく整形したり軽量化したりできる無料ツールです。", keywords: ["JSON整形", "JSONフォーマッター", "JSON検証", "JSON圧縮"] },
    "text-counter": { active: "text", title: "文字数・単語数カウンター", description: "文字数、空白を除いた文字数、単語数、行数、UTF-8バイト数を確認できます。", keywords: ["文字数カウンター", "単語数", "テキストカウンター", "行数カウント"] },
    "letter-case": { active: "case", title: "英字の大文字・小文字変換", description: "英語の文字を大文字、小文字、単語形式、文形式に変換できます。", keywords: ["英字 大文字 小文字", "大文字変換", "小文字変換", "英語ケース変換"] },
    "drawing-board": { active: "drawing", title: "ブラウザお絵描きボード", description: "ブラウザでペン、図形、テキストを使って描画し、PNGとして保存できます。", keywords: ["オンラインお絵描き", "ブラウザペイント", "描画ツール", "PNG保存"] },
    "youtube-thumbnail": { active: "youtube", title: "YouTubeサムネイル抽出", description: "YouTube動画のURLから公開されているサムネイルを解像度別に確認・保存できます。", keywords: ["YouTubeサムネイル", "サムネイル抽出", "YouTube画像保存"] },
    "image-metadata": { active: "metadata", title: "画像情報・サイズ確認", description: "画像の幅・高さ、縦横比、形式、向き、ファイル容量をブラウザで確認できます。", keywords: ["画像サイズ確認", "画像容量", "写真比率", "画像メタデータ"] },
    "developer-tools": { active: "developer", title: "開発者向けユーティリティ", description: "JWTのヘッダー・ペイロード確認、Unix timestamp変換、Base64・URLエンコードを行えます。", keywords: ["JWTデコーダー", "Unix timestamp変換", "Base64エンコーダー", "URLエンコーダー"] },
    "audio-converter": { active: "audio", title: "MP4・動画ファイルからMP3へ変換", description: "所有または変換許可のあるMP4・WebM・MOV・M4AファイルをブラウザでMP3に変換できます。", keywords: ["MP4 MP3変換", "動画 MP3変換", "音声抽出", "WebM MP3変換"] }
  }
};

export function getToolboxPage(locale: ToolboxSeoLocale, slug: string) {
  return TOOLBOX_SLUGS.includes(slug as ToolboxSlug) ? toolboxPages[locale][slug as ToolboxSlug] : undefined;
}
