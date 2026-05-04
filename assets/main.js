
function toggleMenu(){document.getElementById('mainNav').classList.toggle('open')}
function copyText(id){const el=document.getElementById(id);navigator.clipboard.writeText(el.innerText||el.value);alert('Đã sao chép nội dung.')}
function lines(text){return text.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>'- '+x.replace(/^[-•]\s*/,'')).join('\n')||'- [Bổ sung nội dung]'}
function reportTool(){
 const f=id=>document.getElementById(id).value.trim();
 const out=`BẢN NHÁP BÁO CÁO CÔNG VIỆC

1. Thông tin chung
- Đơn vị/bộ phận: ${f('unit')||'[Tên đơn vị/bộ phận]'}
- Người thực hiện: ${f('name')||'[Họ tên]'}
- Thời gian báo cáo: ${f('period')||'[Tuần/tháng/năm]'}

2. Kết quả đã thực hiện
${lines(f('done'))}

3. Khó khăn, vướng mắc
${lines(f('issues'))}

4. Kiến nghị, đề xuất
${lines(f('proposals'))}

5. Nhiệm vụ thời gian tới
${lines(f('next'))}

Ghi chú của blog: Đây là bản nháp để tiết kiệm thời gian, không phải văn bản cuối cùng. Hãy kiểm tra số liệu, căn cứ, tên đơn vị và thông tin nhạy cảm trước khi dùng.`;
 document.getElementById('output').innerText=out;
}
function meetingTool(){
 const f=id=>document.getElementById(id).value.trim();
 const out=`BẢN NHÁP BIÊN BẢN HỌP

1. Thời gian, địa điểm
- Thời gian: ${f('time')||'[Thời gian]'}
- Địa điểm/hình thức: ${f('place')||'[Địa điểm/hình thức]'}

2. Thành phần tham dự
${lines(f('people'))}

3. Nội dung cuộc họp
${lines(f('content'))}

4. Kết luận
${lines(f('conclusion'))}

5. Nhiệm vụ, đầu mối, thời hạn
${lines(f('tasks'))}

Ghi chú: Cần rà soát lại trước khi lưu hành hoặc đưa vào hồ sơ công việc.`;
 document.getElementById('output').innerText=out;
}
function polishTool(){
 const raw=document.getElementById('rawText').value.trim();
 const mode=document.getElementById('mode').value;
 const cleaned=(raw||'[Dán nội dung cần chỉnh sửa vào ô nhập liệu.]').replace(/\s+/g,' ').replace(/(^|\.\s+)([a-zà-ỹ])/g,(m,p,c)=>p+c.toUpperCase());
 let out='';
 if(mode==='formal') out='Phiên bản trang trọng, rõ ràng:\n\n'+cleaned;
 if(mode==='short') out='Phiên bản ngắn gọn, giữ ý chính:\n\n'+cleaned;
 if(mode==='email') out='Phiên bản email công vụ:\n\nKính gửi [Ông/Bà/Đơn vị],\n\n'+cleaned+'\n\nTrân trọng.';
 out+='\n\nGhi chú: Công cụ này chỉ chỉnh hình thức câu chữ cơ bản trên trình duyệt. Với nội dung quan trọng, hãy tự kiểm tra lại.';
 document.getElementById('output').innerText=out;
}
function subscribeDemo(e){e.preventDefault();alert('Form demo: hãy thay bằng ConvertKit, Mailchimp, Google Form hoặc dịch vụ email bạn dùng.');}
