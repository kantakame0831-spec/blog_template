// src/consts.ts
//　著者画像パス
import profileImage from './assets/profile.jpg'; 

// サイト全体の基本情報
export const SITE_TITLE = 'kantakame studio(TEMPLATE)';
export const SITE_DESCRIPTION = 'テクノロジーと自動調理で、日常と仕事のQOLを上げる';

// 著者の情報
export const PROFILE = {
  name: "完太 / Kanta",
  description: "システムエンジニア。ガジェットと自動調理器を愛する20代。",
  avatar: profileImage,
};

// カテゴリ定義：ここを編集するだけで、トップページのカードとサイドバーのリンクが同時に変わります
export const CATEGORIES = [
  {
    slug: 'gadget',
    name: 'Gadget',
    color: 'text-blue-600',
    description: 'デバイスの使い込みレビューや、デスク環境の構築プロセス。',
  },
  {
    slug: 'food',
    name: 'Food',
    color: 'text-orange-500',
    description: 'ホットクックやヘルシオを活用した、効率的で美味しい自炊レシピ。',
  },
  {
    slug: 'programming',
    name: 'Programming',
    color: 'text-green-600',
    description: 'システム開発の実践的なTipsや、効率化のためのコードスニペット。',
  },
];