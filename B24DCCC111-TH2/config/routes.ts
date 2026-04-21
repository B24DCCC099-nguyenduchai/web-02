export default [
  {
    path: '/user',
    layout: false,
    routes: [
      {
        path: '/user/login',
        layout: false,
        name: 'login',
        component: './user/Login',
      },
      {
        path: '/user',
        redirect: '/user/login',
      },
    ],
  },

  ///////////////////////////////////
  // DEFAULT MENU

  {
    path: '/dashboard',
    name: 'Dashboard',
    component: './TrangChu',
    icon: 'HomeOutlined',
  },

  {
    path: '/gioi-thieu',
    name: 'About',
    component: './TienIch/GioiThieu',
    hideInMenu: true,
  },

  {
    path: '/random-user',
    name: 'RandomUser',
    component: './RandomUser',
  },

  {
    path: '/oan-tu-ti',
    name: 'Bai1',
    component: './OanTuTi',
  },

  {
    path: '/question-bank',
    name: 'Bai2',
    component: './QuestionBank',
  },

  ///////////////////////////////////
  // BAI 3 - ĐẶT LỊCH DỊCH VỤ

  {
    path: '/dat-lich-dich-vu',
    name: 'Bai3',
    icon: 'CalendarOutlined',
    routes: [
      {
        path: '/dat-lich-dich-vu',
        redirect: '/dat-lich-dich-vu/nhan-vien',
      },

      {
        path: '/dat-lich-dich-vu/nhan-vien',
        name: 'NhanVien',
        component: './Bai3/NhanVien',
      },

      {
        path: '/dat-lich-dich-vu/dich-vu',
        name: 'DichVu',
        component: './Bai3/DichVu',
      },

      {
        path: '/dat-lich-dich-vu/lich-hen',
        name: 'LichHen',
        component: './Bai3/LichHen',
      },

      {
        path: '/dat-lich-dich-vu/danh-gia',
        name: 'DanhGia',
        component: './Bai3/DanhGia',
      },

      {
        path: '/dat-lich-dich-vu/thong-ke',
        name: 'ThongKe',
        component: './Bai3/ThongKe',
      },
    ],
  },

  ///////////////////////////////////
  ///////////////////////////////////
  // BAI 4 - QUẢN LÝ VĂN BẰNG

  {
    path: '/quan-ly-van-bang',
    name: 'Bai4',
    icon: 'ReadOutlined',
    routes: [
      {
        path: '/quan-ly-van-bang',
        redirect: '/quan-ly-van-bang/so-van-bang',
      },
      {
        path: '/quan-ly-van-bang/so-van-bang',
        name: 'SoVanBang',
        component: './Bai4/SoVanBang',
      },
      {
        path: '/quan-ly-van-bang/cau-hinh',
        name: 'CauHinhBieuMau',
        component: './Bai4/CauHinh',
      },
      {
        path: '/quan-ly-van-bang/cap-phat',
        name: 'CapPhatVanBang',
        component: './Bai4/CapPhat',
      },
      {
        path: '/quan-ly-van-bang/tra-cuu',
        name: 'TraCuuVanBang',
        component: './Bai4/TraCuu',
      },
    ],
  },
  ///////////////////////////////////
  // THÔNG BÁO

  {
    path: '/notification',
    routes: [
      {
        path: './subscribe',
        exact: true,
        component: './ThongBao/Subscribe',
      },
      {
        path: './check',
        exact: true,
        component: './ThongBao/Check',
      },
      {
        path: './',
        exact: true,
        component: './ThongBao/NotifOneSignal',
      },
    ],
    layout: false,
    hideInMenu: true,
  },

  ///////////////////////////////////

  {
    path: '/',
    redirect: '/dashboard',
  },

  {
    path: '/403',
    component: './exception/403/403Page',
    layout: false,
  },

  {
    path: '/hold-on',
    component: './exception/DangCapNhat',
    layout: false,
  },

  {
    component: './exception/404',
  },
];