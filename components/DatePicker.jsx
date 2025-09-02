import RNDateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import {
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { globalStyles } from '../styles/globalStyles';

export default function DatePicker({ form, setForm }) {
  const [showPicker, setShowPicker] = useState(false);
  return (
    <View>
      <Text style={globalStyles.inputLabel}>Date</Text>
      <TouchableOpacity onPress={() => setShowPicker(true)}>
        <TextInput
          style={globalStyles.input}
          value={form.date.toLocaleDateString('en-US')}
          onChangeText={(text) => setForm({ ...form, date: text })}
          editable={false}
        />
      </TouchableOpacity>
      {showPicker && (
        <RNDateTimePicker
          value={form.date}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={(event, date) => {
            setShowPicker(false);
            if (date) {
              setForm({ ...form, date });
            }
          }}
        />
      )}
    </View>
  );
}
