import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal
} from 'react-native'
import { Card, Title, Paragraph, FAB, Button } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

interface Book {
  id: string
  title: string
  author: string
  price: number
  category: string
  status: 'active' | 'draft' | 'archived'
  sales: number
  rating: number
}

const BooksScreen = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [modalVisible, setModalVisible] = useState(false)

  const books: Book[] = [
    {
      id: '1',
      title: 'Advanced Business Strategy',
      author: 'Dr. Sarah Johnson',
      price: 24.99,
      category: 'Business',
      status: 'active',
      sales: 234,
      rating: 4.8
    },
    {
      id: '2',
      title: 'Nursing Fundamentals',
      author: 'Prof. Maria Rodriguez',
      price: 19.99,
      category: 'Nursing',
      status: 'active',
      sales: 189,
      rating: 4.9
    },
    {
      id: '3',
      title: 'Data Science with Python',
      author: 'Dr. Michael Chen',
      price: 29.99,
      category: 'Technology',
      status: 'active',
      sales: 156,
      rating: 4.7
    },
    {
      id: '4',
      title: 'Psychology & Human Behavior',
      author: 'Dr. Emily Watson',
      price: 22.99,
      category: 'Psychology',
      status: 'draft',
      sales: 203,
      rating: 4.6
    }
  ]

  const categories = ['all', 'Business', 'Nursing', 'Technology', 'Psychology', 'Science']

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#4CAF50'
      case 'draft':
        return '#FF9800'
      case 'archived':
        return '#757575'
      default:
        return '#757575'
    }
  }

  const BookCard = ({ book }: { book: Book }) => (
    <Card style={styles.bookCard}>
      <Card.Content>
        <View style={styles.bookHeader}>
          <View style={styles.bookInfo}>
            <Title style={styles.bookTitle}>{book.title}</Title>
            <Badge 
              style={[
                styles.statusBadge, 
                { backgroundColor: getStatusColor(book.status) + '20' }
              ]}
            >
              <Text style={[styles.statusText, { color: getStatusColor(book.status) }]}>
                {book.status.charAt(0).toUpperCase() + book.status.slice(1)}
              </Text>
            </Badge>
          </View>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>₮{book.price}</Text>
            <Text style={styles.category}>{book.category}</Text>
          </View>
        </View>

        <View style={styles.authorInfo}>
          <Icon name="account" size={16} color="#666" />
          <Text style={styles.authorName}>{book.author}</Text>
        </View>

        <View style={styles.bookStats}>
          <View style={styles.statItem}>
            <Icon name="chart-bar" size={16} color="#666" />
            <Text style={styles.statText}>{book.sales} sales</Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="star" size={16} color="#FFC107" />
            <Text style={styles.statText}>{book.rating}</Text>
          </View>
        </View>

        <View style={styles.bookActions}>
          <TouchableOpacity style={styles.editButton}>
            <Icon name="pencil" size={16} color="#004AAD" />
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.viewButton}>
            <Icon name="eye" size={16} color="#ffffff" />
            <Text style={styles.viewButtonText}>View</Text>
          </TouchableOpacity>
        </View>
      </Card.Content>
    </Card>
  )

  const AddBookModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Add New Book</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Icon name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>
          
          {/* Form fields would go here */}
          <TextInput
            style={styles.input}
            placeholder="Book Title"
          />
          <TextInput
            style={styles.input}
            placeholder="Author"
          />
          <TextInput
            style={styles.input}
            placeholder="Price"
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Category"
          />
          
          <View style={styles.modalButtons}>
            <Button 
              mode="outlined" 
              onPress={() => setModalVisible(false)}
              style={styles.modalButton}
            >
              Cancel
            </Button>
            <Button 
              mode="contained" 
              onPress={() => setModalVisible(false)}
              style={styles.modalButton}
            >
              Add Book
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  )

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Books</Text>
        <Text style={styles.headerSubtitle}>
          {filteredBooks.length} books found
        </Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="magnify" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search books..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Category Filter */}
      <View style={styles.filterContainer}>
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            style={[
              styles.filterButton,
              selectedCategory === category && styles.filterButtonActive
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={[
              styles.filterText,
              selectedCategory === category && styles.filterTextActive
            ]}>
              {category === 'all' ? 'All' : category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Books List */}
      <FlatList
        data={filteredBooks}
        renderItem={({ item }) => <BookCard book={item} />}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Add Book FAB */}
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => setModalVisible(true)}
      />

      {/* Add Book Modal */}
      <AddBookModal />
    </View>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 20,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 15,
    elevation: 2
  },
  searchIcon: {
    marginRight: 10
  },
  searchInput: {
    flex: 1,
    height: 45,
    fontSize: 16
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 10,
    flexWrap: 'wrap'
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    elevation: 2
  },
  filterButtonActive: {
    backgroundColor: '#004AAD'
  },
  filterText: {
    fontSize: 14,
    color: '#666666'
  },
  filterTextActive: {
    color: '#ffffff'
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100
  },
  bookCard: {
    marginVertical: 8,
    borderRadius: 12,
    elevation: 3
  },
  bookHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12
  },
  bookInfo: {
    flex: 1
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold'
  },
  priceContainer: {
    alignItems: 'flex-end'
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004AAD'
  },
  category: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  authorName: {
    fontSize: 14,
    color: '#333333',
    marginLeft: 8
  },
  bookStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16
  },
  statText: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 4
  },
  bookActions: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#f0f0f0'
  },
  editButtonText: {
    color: '#004AAD',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#004AAD'
  },
  viewButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#004AAD'
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    elevation: 5
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#004AAD'
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 5
  }
})

export default BooksScreen