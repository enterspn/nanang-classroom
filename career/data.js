/* ห้องเรียนออนไลน์ วิชาการงานอาชีพ (ครูธัญญา)
   แก้ไฟล์นี้ไฟล์เดียวเมื่อเพิ่มรายการ · หน้าตามาจาก ../assets/room.js (ใช้ร่วมกันทุกห้อง)
   item: { title, detail, grade, url, type: 'pdf'|'doc'|'note'|'image'|'link'|'video', kind?, date? } */
window.ROOM = {
  "school": "โรงเรียนนาหนังพัฒนศึกษา",
  "term": "ภาคเรียนที่ 2 ปีการศึกษา 2569",
  "updated": "27 พฤศจิกายน 2569",
  "subject": {
    "name": "การงานอาชีพ",
    "area": "กลุ่มสาระการเรียนรู้การงานอาชีพ",
    "icon": "career",
    "facts": [
      [
        "ชั้น",
        "ม.4"
      ],
      [
        "รายวิชา",
        "ง31102 งานบ้าน"
      ],
      [
        "ภาคเรียน",
        "2 / 2569"
      ]
    ],
    "teaches": "งานบ้าน ง31102 ชั้น ม.4"
  },
  "teacher": {
    "name": "นางธัญญา วังคะฮาด",
    "position": "ครู",
    "dept": "กลุ่มสาระการเรียนรู้การงานอาชีพ"
  },
  "sections": [
    {
      "id": "plans",
      "title": "แผนการสอน",
      "items": [
        {
          "grade": "ม.4",
          "title": "แผนการจัดการเรียนรู้ที่ 4 การประดิษฐ์ของใช้จากลวดกำมะหยี่",
          "detail": "ง31102 งานบ้าน · หน่วยงานประดิษฐ์คิดสร้างสรรค์",
          "url": "https://docs.google.com/viewer?url=https%3A%2F%2Fenterspn.github.io%2Fnanang-classroom%2Fcareer%2Ffiles%2Fplans%2Fm4-g31102-plan4-velvet-wire.docx",
          "type": "doc"
        }
      ]
    },
    {
      "id": "media",
      "title": "คลังสื่อ",
      "items": []
    },
    {
      "id": "clips",
      "title": "คลิปการสอน",
      "items": [
        {
          "title": "Model teacher ครูธัญญา วังคะฮาด",
          "url": "https://www.youtube.com/watch?v=cKLkXqmM-GQ",
          "type": "video"
        },
        {
          "title": "คลิปวิดีโอการสอน วิชาการงานอาชีพ",
          "url": "https://youtu.be/JvWOUatLl8U",
          "type": "video"
        }
      ]
    }
  ]
};
