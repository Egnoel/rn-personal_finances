import { Text, TextInput, View } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

export default function DescriptionInput({ form, setForm, valueInputRef }) {
  return (
    <View>
      <Text style={globalStyles.inputLabel}>Description</Text>
      <TextInput
        style={globalStyles.input}
        value={form.description}
        keyboardType="next"
        onChangeText={(text) => setForm({ ...form, description: text })}
        onSubmitEditing={() => valueInputRef.current.focus()}
      />
    </View>
  );
}
