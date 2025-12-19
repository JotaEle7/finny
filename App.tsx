
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { supabase } from './services/supabase';
import Home from './pages/Home';
import Evaluation from './pages/Evaluation';
import Mindfulness from './pages/Mindfulness';
import Reflection from './pages/Reflection';
import Login from './pages/Login';
import Goals from './pages/Goals';
import Budget from './pages/Budget';
import ChatBot from './components/ChatBot';
import { UserProfile, Goal, Transaction } from './types';

// Componente principal interno
const FinnyApp: React.FC = () => {
  const { user: authUser, loading } = useAuth();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('finny_goals');
    return saved ? JSON.parse(saved) : [];
  });
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Calcular balance actual basado en transacciones
  const calculateBalance = (txs: Transaction[]) => {
    return txs.reduce((acc, curr) => {
      return curr.type === 'income'
        ? acc + curr.amount
        : acc - curr.amount;
    }, 0);
  }

  // Cargar datos al iniciar sesión
  useEffect(() => {
    if (!authUser) {
      setUserProfile(null);
      setTransactions([]);
      return;
    }

    const loadData = async () => {
      // Cargar transacciones desde Supabase
      const { data: txData, error } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false });

      if (error) {
        console.error('Error loading transactions:', error);
        // Fallback empty if error (table might not exist yet)
      }

      const mappedTxs: Transaction[] = (txData || []).map(t => ({
        id: t.id,
        type: t.type,
        amount: t.amount,
        description: t.description,
        date: t.date
      }));

      setTransactions(mappedTxs);

      const balance = calculateBalance(mappedTxs);

      // Configurar perfil
      setUserProfile({
        name: authUser.user_metadata?.name || authUser.email?.split('@')[0] || 'Usuario',
        balance,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + authUser.id
      });
    };

    loadData();
  }, [authUser]);

  // Persistir metas en localStorage (por ahora)
  useEffect(() => {
    localStorage.setItem('finny_goals', JSON.stringify(goals));
  }, [goals]);

  const addIncome = async (amount: number, description: string) => {
    if (!authUser) return;

    const newTx = {
      user_id: authUser.id,
      type: 'income',
      amount,
      description,
      date: new Date().toISOString()
    };

    const { data, error } = await supabase.from('transactions').insert(newTx).select().single();

    if (data) {
      const tx: Transaction = {
        id: data.id,
        type: data.type,
        amount: data.amount,
        description: data.description,
        date: data.date
      };
      const newTxs = [tx, ...transactions];
      setTransactions(newTxs);
      if (userProfile) setUserProfile({ ...userProfile, balance: calculateBalance(newTxs) });
    } else if (error) {
      console.error('Error adding income:', error);
      alert('Error al guardar el ingreso. Asegúrate de ejecutar el script SQL en Supabase.');
    }
  };

  const addExpense = async (amount: number, description: string) => {
    if (!authUser) return;

    const newTx = {
      user_id: authUser.id,
      type: 'expense',
      amount,
      description,
      date: new Date().toISOString()
    };

    const { data, error } = await supabase.from('transactions').insert(newTx).select().single();

    if (data) {
      const tx: Transaction = {
        id: data.id,
        type: data.type,
        amount: data.amount,
        description: data.description,
        date: data.date
      };
      const newTxs = [tx, ...transactions];
      setTransactions(newTxs);
      if (userProfile) setUserProfile({ ...userProfile, balance: calculateBalance(newTxs) });
    } else if (error) {
      console.error('Error adding expense:', error);
      alert('Error al guardar el gasto. Asegúrate de ejecutar el script SQL en Supabase.');
    }
  };

  const addGoal = (name: string, target: number) => {
    const newGoal: Goal = {
      id: Date.now().toString(),
      name,
      target,
      current: 0
    };
    setGoals(prev => [...prev, newGoal]);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
        <span className="text-xl font-bold animate-pulse text-primary">Cargando Finny...</span>
      </div>
    );
  }

  return (
    <Router>
      <div className="relative min-h-screen">
        <Routes>
          <Route path="/login" element={!authUser ? <Login /> : <Navigate to="/" />} />

          {/* Rutas Protegidas */}
          <Route path="/" element={authUser && userProfile ? <Home user={userProfile} /> : <Navigate to="/login" />} />
          <Route path="/evaluation/:type" element={authUser && userProfile ? <Evaluation user={userProfile} addExpense={addExpense} /> : <Navigate to="/login" />} />
          <Route path="/mindfulness" element={authUser && userProfile ? <Mindfulness user={userProfile} /> : <Navigate to="/login" />} />
          <Route path="/reflection" element={authUser ? <Reflection /> : <Navigate to="/login" />} />
          <Route path="/goals" element={authUser && userProfile ? <Goals goals={goals} addGoal={addGoal} balance={userProfile.balance} /> : <Navigate to="/login" />} />
          <Route path="/budget" element={authUser && userProfile ? <Budget transactions={transactions} addIncome={addIncome} balance={userProfile.balance} /> : <Navigate to="/login" />} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        {authUser && <ChatBot />}
      </div>
    </Router>
  );
};

// Wrapper Final
const App: React.FC = () => {
  return (
    <AuthProvider>
      <FinnyApp />
    </AuthProvider>
  );
};

export default App;
