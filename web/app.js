const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');
const progress = document.getElementById('progress');
const progressBar = document.getElementById('progressBar');
const preview = document.getElementById('preview');
const previewImg = document.getElementById('previewImg');
const metaName = document.getElementById('metaName');
const metaSize = document.getElementById('metaSize');
const metaLink = document.getElementById('metaLink');
const toast = document.getElementById('toast');

let currentFile = null;

function formatBytes(bytes) {
  const sizes = ['B','KB','MB','GB'];
  let i = 0;
  let val = bytes;
  while (val >= 1024 && i < sizes.length - 1) {
    val /= 1024;
    i++;
  }
  return `${val.toFixed(1)} ${sizes[i]}`;
}

function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  setTimeout(() => (toast.hidden = true), 3000);
}

dropzone.addEventListener('click', () => fileInput.click());
dropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropzone.classList.add('dragover');
});
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('dragover');
  const file = e.dataTransfer.files?.[0];
  if (file) onSelect(file);
});
fileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (file) onSelect(file);
});

function onSelect(file) {
  if (!file.type.startsWith('image/')) {
    showToast('请选择图片文件');
    return;
  }
  currentFile = file;
  uploadBtn.disabled = false;
  const reader = new FileReader();
  reader.onload = () => {
    preview.hidden = false;
    previewImg.src = reader.result;
    metaName.textContent = file.name;
    metaSize.textContent = formatBytes(file.size);
    metaLink.hidden = true;
  };
  reader.readAsDataURL(file);
}

uploadBtn.addEventListener('click', async () => {
  if (!currentFile) return;
  uploadBtn.disabled = true;
  progress.hidden = false;
  progressBar.style.width = '0%';

  try {
    const form = new FormData();
    form.append('file', currentFile);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/upload');
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        const pct = Math.round((e.loaded / e.total) * 100);
        progressBar.style.width = `${pct}%`;
      }
    };
    const res = await new Promise((resolve, reject) => {
      xhr.onload = () => resolve(xhr);
      xhr.onerror = () => reject(new Error('网络错误'));
      xhr.send(form);
    });
    if (res.status !== 200) {
      showToast('上传失败');
      uploadBtn.disabled = false;
      return;
    }
    const data = JSON.parse(res.responseText);
    metaLink.hidden = false;
    metaLink.href = data.url;
    metaLink.textContent = '查看原图';
    showToast('上传成功');
  } catch (e) {
    showToast(e.message || '上传失败');
  } finally {
    uploadBtn.disabled = false;
    progress.hidden = true;
  }
});
