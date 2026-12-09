import type { ToolboxTool } from "@/components/ToolboxClient";

export const TOOLBOX_SLUGS = [
  "image-tools",
  "json-formatter",
  "text-counter",
  "drawing-board",
  "youtube-thumbnail",
  "image-metadata",
  "developer-tools",
  "audio-converter"
] as const;

export type ToolboxSlug = (typeof TOOLBOX_SLUGS)[number];
export type ToolboxSeoLocale = "ko" | "en" | "ja";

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
