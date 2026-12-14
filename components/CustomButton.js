import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

export default function CustomButton({
  title,
  onPress,
  disabled = false,
  variant = 'primary',
  icon = null,
  style,
}) {
  const isDisabled =
    disabled || variant === 'disabled';

  const isOutline =
    variant === 'outline';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isOutline
          ? styles.outlineBtn
          : styles.primaryBtn,
        isDisabled && styles.disabledBtn,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityState={{
        disabled: isDisabled,
      }}
    >
      {icon ? (
        <Text
          style={[
            styles.icon,
            isOutline
              ? styles.outlineText
              : styles.text,
            isDisabled && styles.disabledText,
          ]}
        >
          {icon}
        </Text>
      ) : null}

      <Text
        style={[
          styles.text,
          isOutline && styles.outlineText,
          isDisabled && styles.disabledText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  primaryBtn: {
    backgroundColor: '#FF8C00',
  },

  outlineBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#FF8C00',
  },

  disabledBtn: {
    backgroundColor: '#CCCCCC',
    borderColor: '#CCCCCC',
  },

  text: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },

  outlineText: {
    color: '#FF8C00',
  },

  disabledText: {
    color: '#FFFFFF',
  },

  icon: {
    fontSize: 18,
    fontWeight: '800',
    marginRight: 8,
  },
});
