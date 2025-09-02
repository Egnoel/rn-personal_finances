import AsyncStorage from '@react-native-async-storage/async-storage';
import { useContext, useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Button from '../../components/Button';
import CategoryPicker from '../../components/CategoryPicker';
import CurrencyInput from '../../components/CurrencyInput';
import DatePicker from '../../components/DatePicker';
import DescriptionInput from '../../components/DescriptionInput';
import { categories } from '../../constants/categories';
import { colors } from '../../constants/colors';
import { MoneyContext } from '../../contexts/GlobalState';
import { globalStyles } from '../../styles/globalStyles';

const AddTransactions = () => {
  const initialForm = {
    description: '',
    value: 0,
    date: new Date(),
    category: categories.income.name,
  };
  const [form, setForm] = useState(initialForm);
  const valueInputRef = useRef();
  const [transactions, setTransactions] = useContext(MoneyContext);

  const setAsyncStorage = async (data) => {
    try {
      await AsyncStorage.setItem('transactions', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data to AsyncStorage:', error);
    }
  };

  const AddTransaction = async () => {
    const newTransaction = { id: transactions.length + 1, ...form };
    const updatedTransactions = [...transactions, newTransaction];
    setTransactions(updatedTransactions);
    await setAsyncStorage(updatedTransactions);
    setForm(initialForm);
    Alert.alert('Success', 'Transaction added successfully');
  };

  return (
    <View style={globalStyles.container}>
      <ScrollView style={globalStyles.content}>
        <KeyboardAvoidingView style={styles.form}>
          <DescriptionInput
            form={form}
            setForm={setForm}
            valueInputRef={valueInputRef}
          />
          <CurrencyInput
            form={form}
            setForm={setForm}
            valueInputRef={valueInputRef}
          />
          <DatePicker form={form} setForm={setForm} />
          <CategoryPicker form={form} setForm={setForm} />
        </KeyboardAvoidingView>
        <Button onPress={AddTransaction}>Add</Button>
      </ScrollView>
    </View>
  );
};

export default AddTransactions;

const styles = StyleSheet.create({
  form: {
    gap: 12,
    marginBottom: 24,
    marginTop: 12,
  },
  picker: {
    display: 'flex',
    justifyContent: 'center',
    height: 55,
    borderColor: colors.secondaryText,
    borderWidth: 1,
    borderRadius: 8,
    flexGrow: 1,
  },
});
