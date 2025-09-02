import { Text, TextInput, View } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

export default function CurrencyInput({ form, setForm, valueInputRef }) {
  const handleCurrencyChange = (text) => {
    const formatedValue = text.replace(/\D/g, '');
    const numericValue = formatedValue ? parseFloat(formatedValue) / 100 : 0;
    setForm({ ...form, value: numericValue });
  };
  return (
    <View>
      <Text style={globalStyles.inputLabel}>Value</Text>
      <TextInput
        style={globalStyles.input}
        keyboardType="numeric"
        value={form.value.toLocaleString('en-US', {
          style: 'currency',
          currency: 'USD',
        })}
        onChangeText={(text) => handleCurrencyChange(text)}
        ref={valueInputRef}
      />
    </View>
  );
}
