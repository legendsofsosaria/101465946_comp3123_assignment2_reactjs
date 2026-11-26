const multer = require('multer')
const path = require('path')
const crypto = require('crypto')
const fs = require('fs');

const uploadDir = path.join(__dirname, '../uploads/profile-pictures');
fs.mkdirSync(uploadDir, {recursive: true});

const storage = multer.diskStorage({
    destination: function (req, file, cb)
    {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb)
    {
        const uniqueName = crypto.randomUUID();
        const extensions = {
            'image/jpeg': '.jpg',
            'image/png': '.png',
            'image/webp': '.webp'
        };
        cb(null, `${uniqueName}${extensions[file.mimetype]}`);
    }
});

// Configure allowed file types
const fileFilter = (req, file, cb) =>
{
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (allowedTypes.includes(file.mimetype))
    {
        cb(null, true);
    }
    else
    {
        cb(new Error('Only JPEG, PNG and WebP images are allowed.'));
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
});

module.exports = {upload};