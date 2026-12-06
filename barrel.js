// (() => {
//     const K = 0.05;  // 變形強度
//     const S = 0.997;  // 縮放，越小邊緣黑邊越少，但中央放大越多
//     const crt = document.getElementById('crt-content');
//     const mobileQuery = window.matchMedia('(max-width: 700px), (hover: none) and (pointer: coarse)');

//     let holder = document.getElementById('barrel-svg');
//     if (!holder) {
//         holder = document.createElement('div');
//         holder.id = 'barrel-svg';
//         holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
//         document.body.appendChild(holder);
//     }

//     function build() {
//         if (mobileQuery.matches) {
//             crt.style.removeProperty('filter');
//             holder.innerHTML = '';
//             return;
//         }

//         const W = crt.clientWidth;
//         const H = Math.max(crt.scrollHeight, window.innerHeight);
//         const w = Math.round(W / 2), h = Math.round(H / 2); // 位移圖用一半解析度即可

//         // 1) 算出每個像素要「從哪裡取樣」的位移量（單位：px）
//         const offX = new Float32Array(w * h);
//         const offY = new Float32Array(w * h);
//         let max = 1;
//         for (let y = 0; y < h; y++) {
//             for (let x = 0; x < w; x++) {
//                 const cx = (x + 0.5) / w * 2 - 1;
//                 const cy = (y + 0.5) / h * 2 - 1;
//                 const f = (1 + K * (cx * cx + cy * cy)) * S; // 同你的 shader 公式
//                 const dx = (cx * f - cx) * W / 2;
//                 const dy = (cy * f - cy) * H / 2;
//                 const i = y * w + x;
//                 offX[i] = dx; offY[i] = dy;
//                 max = Math.max(max, Math.abs(dx), Math.abs(dy));
//             }
//         }
//         const scale = max * 2;

//         // 2) 把位移量編碼成 R、G 通道（128 = 不位移）
//         const c = document.createElement('canvas');
//         c.width = w; c.height = h;
//         const ctx = c.getContext('2d');
//         const img = ctx.createImageData(w, h);
//         for (let i = 0; i < w * h; i++) {
//             img.data[i * 4]     = Math.round((0.5 + offX[i] / scale) * 255);
//             img.data[i * 4 + 1] = Math.round((0.5 + offY[i] / scale) * 255);
//             img.data[i * 4 + 2] = 128;
//             img.data[i * 4 + 3] = 255;
//         }
//         ctx.putImageData(img, 0, 0);
//         const url = c.toDataURL('image/png');

//         // 3) 建立 SVG filter 並套用
//         holder.innerHTML = `
//         <svg width="0" height="0" xmlns="http://www.w3.org/2000/svg">
//         <filter id="barrel" filterUnits="userSpaceOnUse"
//                 x="0" y="0" width="${W}" height="${H}"
//                 color-interpolation-filters="sRGB">
//             <feImage href="${url}" x="0" y="0" width="${W}" height="${H}"
//                     preserveAspectRatio="none" result="map"/>
//             <feDisplacementMap in="SourceGraphic" in2="map" scale="${scale}"
//                     xChannelSelector="R" yChannelSelector="G"/>
//         </filter>
//         </svg>`;
//         crt.style.filter = 'url(#barrel)';
//     }

//     build();
//     let t;
//     window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(build, 150); });
// })();