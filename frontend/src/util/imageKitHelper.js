
//utils/imagePaths.js
export const getAvatarPath = (filename) => {
  return `avatars/${filename || 'user_avatar2.png'}`;
};

export const getBlogImagePath = (filename) => {
  return `blog/${filename || 'Hero_Easter.webp'}`;
};

export const getSiteImagePath = (filename) => {
  return `site/${filename || 'default-blog.png'}`;
};

