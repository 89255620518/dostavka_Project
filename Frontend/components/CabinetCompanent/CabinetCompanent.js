import { useState, useEffect, useCallback } from 'react';
import {
    Container, Box, Modal, TextField, Button, Typography, IconButton, Snackbar, Alert
} from "@mui/material";
import styles from './cabinet.module.css';
import { Settings as SettingsIcon, Logout as LogoutIcon } from '@mui/icons-material';
import { useRouter } from "next/router";
import Head from 'next/head';
import appService from '../../api/apiNode';

const CabinetPage = () => {
    const router = useRouter();
    const [state, setState] = useState({
        userData: {
            id: 0,
            firstName: '',
            lastName: '',
            email: '',
            phoneNumber: '',
            role: 'user'
        },
        isLoading: false, // Изменено на false, так как данные будем брать из localStorage
        error: '',
        editModalOpen: false,
        tempUserData: {},
        snackbarOpen: false,
        snackbarMessage: '',
        snackbarSeverity: 'success',
        orders: [],
        scores: 0,
        selectedOrder: null,
        orderDetailsModalOpen: false
    });

    // Вспомогательные функции
    const formatDate = useCallback((dateString) => {
        return new Date(dateString).toLocaleDateString('ru-RU');
    }, []);

    const formatTime = useCallback((dateString) => {
        return new Date(dateString).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    }, []);

    const getStatusInfo = useCallback((status) => {
        const statusMap = {
            pending: { text: 'Ожидает оплаты', className: styles.wait },
            paid: { text: 'Оплачен', className: styles.delivered },
            processing_payment: { text: 'Платеж обрабатывается', className: styles.wait },
            completed: { text: 'Доставлен', className: styles.delivered },
            failed: { text: 'Отменен', className: styles.canceled }
        };
        return statusMap[status] || { text: status, className: styles.wait };
    }, []);

    const countItemsInOrder = useCallback((order) => {
        return order.items.reduce((sum, item) => sum + item.quantity, 0);
    }, []);

    const formatPhoneNumber = useCallback((phone) => {
        if (!phone) return '+7';
        const cleaned = phone.replace(/\D/g, '');
        const match = cleaned.match(/^7?(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
        if (!match) return '+7';
        return `+7${match[1] ? ' (' + match[1] : ''}${match[2] ? ') ' + match[2] : ''}${match[3] ? '-' + match[3] : ''}${match[4] ? '-' + match[4] : ''}`;
    }, []);

    // Основные обработчики
    const showSnackbar = useCallback((message, severity) => {
        setState(prev => ({ ...prev, snackbarMessage: message, snackbarSeverity: severity, snackbarOpen: true }));
    }, []);

    const handleSnackbarClose = useCallback(() => {
        setState(prev => ({ ...prev, snackbarOpen: false }));
    }, []);

    const handleEditOpen = useCallback(() => {
        setState(prev => ({
            ...prev,
            tempUserData: {
                firstName: prev.userData.firstName,
                lastName: prev.userData.lastName,
                phoneNumber: prev.userData.phoneNumber,
                email: prev.userData.email
            },
            editModalOpen: true
        }));
    }, []);

    const handleSaveProfile = useCallback(async () => {
        try {
            const updatedUser = await appService.updateProfile({
                firstName: state.tempUserData.firstName || '',
                lastName: state.tempUserData.lastName || '',
                phoneNumber: state.tempUserData.phoneNumber || '',
                email: state.tempUserData.email || ''
            });

            setState(prev => ({
                ...prev,
                userData: {
                    ...prev.userData,
                    firstName: updatedUser.user.firstName,
                    lastName: updatedUser.user.lastName,
                    phoneNumber: updatedUser.user.phoneNumber || '',
                    email: updatedUser.user.email
                },
                editModalOpen: false
            }));

            localStorage.setItem('user', JSON.stringify(updatedUser.user));
            showSnackbar('Профиль успешно обновлен', 'success');
        } catch (err) {
            showSnackbar(err.message || 'Ошибка сохранения данных', 'error');
        }
    }, [state.tempUserData, showSnackbar]);

    const handleLogout = useCallback(() => {
        appService.logout();
        router.push('/login');
    }, [router]);

    const adminClick = useCallback(() => {
        router.push('/admin');
    }, [router]);

    const handleOrderDetailsOpen = useCallback((order) => {
        setState(prev => ({ ...prev, selectedOrder: order, orderDetailsModalOpen: true }));
    }, []);

    // Загрузка данных пользователя из localStorage
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) {
            setState(prev => ({
                ...prev,
                userData: {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    phoneNumber: user.phoneNumber,
                    role: user.role
                }
            }));
        }
    }, []);

    // Загрузка заказов
    useEffect(() => {
        const loadOrders = async () => {
            try {
                const ordersResponse = await appService.getOrders();
                console.log(ordersResponse, 'order')
                const orders = ordersResponse.map((order) => ({
                    id: order.id,
                    totalAmount: typeof order.totalAmount === 'string' ?
                        parseFloat(order.totalAmount) : Number(order.totalAmount),
                    deliveryAddress: order.deliveryAddress,
                    deliveryTime: order.deliveryTime,
                    status: order.status,
                    created_at: order.created_at,
                    items: order.items.map((item) => ({
                        name: item.name,
                        quantity: item.quantity,
                        price: typeof item.price === 'string' ? parseFloat(item.price) : Number(item.price)
                    }))
                }));

                setState(prev => ({
                    ...prev,
                    orders,
                    scores: Math.floor(Math.random() * 100)
                }));
            } catch (err) {
                console.error('Ошибка загрузки заказов:', err);
            }
        };

        loadOrders();
    }, []);

    useEffect(() => {
        if (state.orders.length === 0) return;

        const pendingOrders = state.orders.filter(order =>
            ['pending', 'processing_payment'].includes(order.status)
        );

        if (pendingOrders.length === 0) return;

        const checkStatuses = async () => {
            try {
                const updates = await Promise.all(
                    pendingOrders.map(async (order) => {
                        try {
                            const statusData = await appService.checkPaymentStatus(order.id);
                            return { orderId: order.id, status: statusData.status };
                        } catch (error) {
                            console.error(`Error checking status for order ${order.id}:`, error);
                            return null;
                        }
                    })
                );

                const successfulUpdates = updates.filter(Boolean);

                if (successfulUpdates.length > 0) {
                    setState(prev => ({
                        ...prev,
                        orders: prev.orders.map(order => {
                            const update = successfulUpdates.find(u => u.orderId === order.id);
                            return update ? { ...order, status: update.status } : order;
                        })
                    }));
                }
            } catch (error) {
                console.error('Error checking payment statuses:', error);
            }
        };

        const intervalId = setInterval(checkStatuses, 30000);
        checkStatuses();

        return () => clearInterval(intervalId);
    }, [state.orders]);

    // Рендер модального окна деталей заказа
    const renderOrderDetailsModal = useCallback(() => {
        if (!state.selectedOrder) return null;

        const statusInfo = getStatusInfo(state.selectedOrder.status);

        return (
            <Modal open={state.orderDetailsModalOpen} onClose={() => setState(prev => ({ ...prev, orderDetailsModalOpen: false }))}>
                <Box sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: { xs: "90%", md: "400px" },
                    bgcolor: 'background.paper',
                    boxShadow: 24,
                    p: 4,
                    borderRadius: 2,
                    outline: 'none'
                }}>
                    <Typography variant="h6" gutterBottom>
                        Детали заказа #{state.selectedOrder.id}
                    </Typography>
                    <Typography variant="body1">
                        Статус: <span className={statusInfo.className}>{statusInfo.text}</span>
                    </Typography>
                    <Typography variant="body1">Адрес: {state.selectedOrder.deliveryAddress}</Typography>
                    <Typography variant="body1">
                        Время: {formatDate(state.selectedOrder.deliveryTime)} в {formatTime(state.selectedOrder.deliveryTime)}
                    </Typography>
                    <Typography variant="body1">Сумма: {state.selectedOrder.totalAmount}₽</Typography>

                    <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                        Товары:
                    </Typography>
                    {state.selectedOrder.items.map((item, index) => (
                        <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography variant="body2">{item.name} (x{item.quantity})</Typography>
                            <Typography variant="body2">{item.price}₽</Typography>
                        </Box>
                    ))}

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                        <Button onClick={() => setState(prev => ({ ...prev, orderDetailsModalOpen: false }))}>
                            Закрыть
                        </Button>
                    </Box>
                </Box>
            </Modal>
        );
    }, [state.selectedOrder, state.orderDetailsModalOpen, getStatusInfo, formatDate, formatTime]);

    if (state.error) {
        return (
            <>
                <Head>
                    <title>Поминки-Доставка - Личный кабинет</title>
                    <meta name="viewport" content="initial-scale=1.0, width=device-width" />
                </Head>
                <Container maxWidth="md" sx={{
                    textAlign: 'center',
                    mt: 10,
                    p: 4,
                    borderRadius: 2,
                    boxShadow: 1,
                    backgroundColor: 'background.paper',
                    paddingTop: '150px'
                }}>
                    <Typography variant="h6" color="error" gutterBottom>
                        Произошла ошибка
                    </Typography>
                    <Typography paragraph>{state.error}</Typography>
                    <Button
                        variant="contained"
                        onClick={() => window.location.reload()}
                        sx={{ mt: 2 }}
                    >
                        Попробовать снова
                    </Button>
                </Container>
            </>
        );
    }

    return (
        <>
            <Head>
                <title>Поминки-Доставка - Личный кабинет</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            </Head>
            <Container maxWidth="md" sx={{ py: 4, paddingTop: '150px' }}>
                {/* Шапка профиля */}
                <Box sx={{
                    position: 'relative',
                    p: 4,
                    mb: 4,
                    borderRadius: 2,
                    boxShadow: 3,
                    backgroundColor: 'background.paper',
                    textAlign: 'center'
                }}>
                    <Box sx={{ position: 'absolute', top: 16, right: 16 }}>
                        <IconButton onClick={handleEditOpen} sx={{ mr: 1 }}>
                            <SettingsIcon />
                        </IconButton>
                        <IconButton onClick={handleLogout}>
                            <LogoutIcon />
                        </IconButton>
                    </Box>

                    <Typography className={styles.names} variant="h4" gutterBottom>
                        {state.userData.firstName} {state.userData.lastName}
                    </Typography>

                    <Typography variant="subtitle1" color="text.secondary">
                        {formatPhoneNumber(state.userData.phoneNumber)}
                    </Typography>

                    <Typography variant="subtitle1" color="text.secondary">
                        {state.userData.email}
                    </Typography>

                    {state.userData.role === 'admin' && (
                        <Button className={styles.adminPanel} onClick={adminClick}>
                            Админ панель
                        </Button>
                    )}

                    <Box className={styles.flex}>
                        <p className={styles.orders__counter}>{state.orders.length} заказов</p>
                        <Box className={styles.border} />
                        <p className={styles.orders__counter}>{state.scores} баллов</p>
                    </Box>
                </Box>

                {/* История заказов */}
                <Box>
                    <Typography variant="h5" textAlign="center" sx={{ mb: 4, color: '#ffffff' }}>
                        История заказов
                    </Typography>

                    {state.orders.length === 0 ? (
                        <Typography variant="body1" textAlign="center" sx={{ mt: 2 }}>
                            У вас пока нет заказов
                        </Typography>
                    ) : (
                        state.orders.map((order) => {
                            const statusInfo = getStatusInfo(order.status);
                            return (
                                <Box key={order.id} className={styles.orders}>
                                    <Box className={styles.date__container}>
                                        <Typography className={styles.text}>{formatDate(order.created_at)}</Typography>
                                        <Typography className={styles.text}>{formatTime(order.created_at)}</Typography>
                                        <Typography className={`${styles.status} ${statusInfo.className}`}>
                                            {statusInfo.text}
                                        </Typography>
                                    </Box>
                                    <Box className={styles.date__container}>
                                        <Typography className={styles.text}>{countItemsInOrder(order)} товара</Typography>
                                        <Typography className={styles.text}>{order.totalAmount}₽</Typography>
                                        <Button
                                            className={styles.btn}
                                            onClick={() => handleOrderDetailsOpen(order)}
                                        >
                                            Смотреть заказ
                                        </Button>
                                    </Box>
                                </Box>
                            );
                        })
                    )}
                </Box>

                {/* Модальное окно редактирования профиля */}
                <Modal open={state.editModalOpen} onClose={() => setState(prev => ({ ...prev, editModalOpen: false }))}>
                    <Box sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 400,
                        bgcolor: 'background.paper',
                        boxShadow: 24,
                        p: 4,
                        borderRadius: 2,
                        outline: 'none'
                    }}>
                        <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                            Редактировать профиль
                        </Typography>

                        <TextField
                            fullWidth
                            label="Имя"
                            value={state.tempUserData.firstName || ''}
                            onChange={(e) => setState(prev => ({
                                ...prev,
                                tempUserData: { ...prev.tempUserData, firstName: e.target.value }
                            }))}
                            margin="normal"
                            required
                        />

                        <TextField
                            fullWidth
                            label="Фамилия"
                            value={state.tempUserData.lastName || ''}
                            onChange={(e) => setState(prev => ({
                                ...prev,
                                tempUserData: { ...prev.tempUserData, lastName: e.target.value }
                            }))}
                            margin="normal"
                            required
                        />

                        <TextField
                            fullWidth
                            label="Телефон"
                            value={formatPhoneNumber(state.tempUserData.phoneNumber || '+7')}
                            onChange={(e) => {
                                let value = e.target.value.replace(/\D/g, '');
                                if (!value.startsWith('7') && value !== '') {
                                    value = '7' + value.replace(/^7?/, '');
                                }
                                if (value.length > 11) {
                                    value = value.slice(0, 11);
                                }
                                setState(prev => ({
                                    ...prev,
                                    tempUserData: { ...prev.tempUserData, phoneNumber: e.target.value }
                                }))
                            }}
                            margin="normal"
                            required
                            placeholder="+7 (___) ___-__-__"
                        />

                        <TextField
                            fullWidth
                            label="Email"
                            value={state.tempUserData.email || ''}
                            onChange={(e) => setState(prev => ({
                                ...prev,
                                tempUserData: { ...prev.tempUserData, email: e.target.value }
                            }))}
                            margin="normal"
                            required
                            type="email"
                        />

                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                            <Button
                                onClick={() => setState(prev => ({ ...prev, editModalOpen: false }))}
                                sx={{ mr: 2 }}
                            >
                                Отмена
                            </Button>
                            <Button
                                variant="contained"
                                onClick={handleSaveProfile}
                                disabled={!state.tempUserData.firstName || !state.tempUserData.lastName || !state.tempUserData.email}
                            >
                                Сохранить
                            </Button>
                        </Box>
                    </Box>
                </Modal>

                {/* Уведомления */}
                <Snackbar
                    open={state.snackbarOpen}
                    autoHideDuration={6000}
                    onClose={handleSnackbarClose}
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                >
                    <Alert onClose={handleSnackbarClose} severity={state.snackbarSeverity}>
                        {state.snackbarMessage}
                    </Alert>
                </Snackbar>

                {renderOrderDetailsModal()}
            </Container>
        </>
    );
};

export default CabinetPage;