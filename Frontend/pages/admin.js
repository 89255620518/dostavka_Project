import Admin from "../components/Admin/Admin";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { Snackbar, Alert, setRef } from "@mui/material"; // Или используйте notistack
import Head from 'next/head'

function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [refresh, setRefresh] = useState(null)
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error"
  });


  useEffect(() => {
    if (typeof window !== "undefined") {
      const userData = JSON.parse(localStorage.getItem('user'));
      const refreshToket = localStorage.getItem('refreshToken');

      // Проверяем только при загрузке страницы
      if (!userData || userData?.role !== 'admin') {
        showSnackbar("Нет доступа. Авторизуйтесь как администратор");
        setTimeout(() => {
          localStorage.removeItem('user');
          router.push('/login');
        }, 300);
      } else {
        setRefresh(refreshToket);
        setIsAdmin(true);
      }

      setLoading(false);
    }
  }, [router]);

  const showSnackbar = (message, severity = "error") => {
    setSnackbar({
      open: true,
      message,
      severity
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  if (loading) return <div>Loading...</div>;

  return isAdmin ? (
    <>
      <Head>
        <title>Поминки-Доставка — панель администратора</title>
        <meta name="description" content="Поминки-Доставка предлагает широкий выбор поминальных обедов, чтобы вы могли сосредоточиться на важном. Мы обеспечим быструю и качественную доставку, чтобы ваши близкие были окружены заботой и уважением." />
      </Head>
      <Admin />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  ) : null;
}

export default AdminPage;