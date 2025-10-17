import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch
} from 'react-native'
import { Card, Title } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

const SettingsScreen = () => {
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [autoSync, setAutoSync] = useState(true)

  const SettingItem = ({ 
    title, 
    description, 
    icon, 
    onPress, 
    hasSwitch = false,
    value = false,
    onValueChange 
  }: { 
    title: string
    description?: string
    icon: string
    onPress?: () => void
    hasSwitch?: boolean
    value?: boolean
    onValueChange?: (value: boolean) => void
  }) => (
    <TouchableOpacity 
      style={styles.settingItem} 
      onPress={onPress}
      disabled={hasSwitch}
    >
      <View style={styles.settingLeft}>
        <Icon name={icon} size={24} color="#004AAD" style={styles.settingIcon} />
        <View>
          <Text style={styles.settingTitle}>{title}</Text>
          {description && <Text style={styles.settingDescription}>{description}</Text>}
        </View>
      </View>
      {hasSwitch ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#e0e0e0', true: '#004AAD' }}
          thumbColor={value ? '#ffffff' : '#f4f3f4'}
        />
      ) : (
        <Icon name="chevron-right" size={24} color="#cccccc" />
      )}
    </TouchableOpacity>
  )

  const SectionHeader = ({ title }: { title: string }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  )

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>Manage your preferences</Text>
      </View>

      {/* Profile Section */}
      <Card style={styles.profileCard}>
        <Card.Content>
          <View style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Icon name="account" size={40} color="#ffffff" />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Admin User</Text>
              <Text style={styles.profileEmail}>admin@ebooknest.com</Text>
              <Text style={styles.profileRole}>Store Administrator</Text>
            </View>
            <TouchableOpacity style={styles.editProfileButton}>
              <Icon name="pencil" size={20} color="#004AAD" />
            </TouchableOpacity>
          </View>
        </Card.Content>
      </Card>

      {/* Notifications */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <SectionHeader title="Notifications" />
          <SettingItem
            title="Push Notifications"
            description="Receive push notifications for new orders"
            icon="bell-outline"
            hasSwitch
            value={notifications}
            onValueChange={setNotifications}
          />
          <SettingItem
            title="Email Notifications"
            description="Get email alerts for important events"
            icon="email-outline"
            onPress={() => console.log('Email settings')}
          />
          <SettingItem
            title="Order Updates"
            description="Notifications for order status changes"
            icon="cart-outline"
            onPress={() => console.log('Order notifications')}
          />
        </Card.Content>
      </Card>

      {/* App Preferences */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <SectionHeader title="App Preferences" />
          <SettingItem
            title="Dark Mode"
            description="Switch to dark theme"
            icon="theme-light-dark"
            hasSwitch
            value={darkMode}
            onValueChange={setDarkMode}
          />
          <SettingItem
            title="Auto Sync"
            description="Automatically sync data"
            icon="sync"
            hasSwitch
            value={autoSync}
            onValueChange={setAutoSync}
          />
          <SettingItem
            title="Language"
            description="English"
            icon="translate"
            onPress={() => console.log('Language settings')}
          />
        </Card.Content>
      </Card>

      {/* Store Settings */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <SectionHeader title="Store Settings" />
          <SettingItem
            title="Payment Methods"
            description="Manage payment options"
            icon="credit-card-outline"
            onPress={() => console.log('Payment methods')}
          />
          <SettingItem
            title="Tax Settings"
            description="Configure tax rates"
            icon="calculator"
            onPress={() => console.log('Tax settings')}
          />
          <SettingItem
            title="Shipping Options"
            description="Delivery methods"
            icon="truck-delivery-outline"
            onPress={() => console.log('Shipping settings')}
          />
        </Card.Content>
      </Card>

      {/* Security */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <SectionHeader title="Security" />
          <SettingItem
            title="Change Password"
            description="Update your password"
            icon="lock-outline"
            onPress={() => console.log('Change password')}
          />
          <SettingItem
            title="Two-Factor Authentication"
            description="Add extra security"
            icon="shield-account-outline"
            onPress={() => console.log('2FA settings')}
          />
          <SettingItem
            title="Login Activity"
            description="View recent logins"
            icon="history"
            onPress={() => console.log('Login history')}
          />
        </Card.Content>
      </Card>

      {/* About */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <SectionHeader title="About" />
          <SettingItem
            title="App Version"
            description="v1.0.0"
            icon="information-outline"
            onPress={() => console.log('App info')}
          />
          <SettingItem
            title="Help & Support"
            description="Get help"
            icon="help-circle-outline"
            onPress={() => console.log('Help')}
          />
          <SettingItem
            title="Privacy Policy"
            description="Read our privacy policy"
            icon="shield-check-outline"
            onPress={() => console.log('Privacy policy')}
          />
          <SettingItem
            title="Terms of Service"
            description="Terms and conditions"
            icon="file-document-outline"
            onPress={() => console.log('Terms')}
          />
        </Card.Content>
      </Card>

      {/* Danger Zone */}
      <Card style={styles.dangerCard}>
        <Card.Content>
          <SectionHeader title="Danger Zone" />
          <TouchableOpacity style={styles.dangerButton}>
            <Icon name="logout" size={20} color="#F44336" style={styles.dangerIcon} />
            <View>
              <Text style={styles.dangerButtonText}>Sign Out</Text>
              <Text style={styles.dangerButtonSubtext}>Sign out of your account</Text>
            </View>
          </TouchableOpacity>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0'
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#004AAD'
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666666',
    marginTop: 4
  },
  profileCard: {
    margin: 20,
    borderRadius: 12,
    elevation: 4
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#004AAD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15
  },
  profileInfo: {
    flex: 1
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333'
  },
  profileEmail: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2
  },
  profileRole: {
    fontSize: 12,
    color: '#004AAD',
    marginTop: 4
  },
  editProfileButton: {
    padding: 8
  },
  sectionCard: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 12,
    elevation: 4
  },
  sectionHeader: {
    marginBottom: 15
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004AAD'
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  settingIcon: {
    marginRight: 15
  },
  settingTitle: {
    fontSize: 16,
    color: '#333333'
  },
  settingDescription: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2
  },
  dangerCard: {
    margin: 20,
    borderRadius: 12,
    elevation: 4,
    borderColor: '#F44336',
    borderWidth: 1
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15
  },
  dangerIcon: {
    marginRight: 15
  },
  dangerButtonText: {
    fontSize: 16,
    color: '#F44336',
    fontWeight: 'bold'
  },
  dangerButtonSubtext: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2
  }
})

export default SettingsScreen