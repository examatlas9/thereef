#!/usr/bin/env python3
"""
Backend API Testing for The Reef Rooftop Restaurant
Tests all API endpoints with valid and invalid data scenarios
"""

import requests
import json
import sys
from datetime import datetime, timedelta

# Base URL from environment
BASE_URL = "https://rooftop-dining-hub-3.preview.emergentagent.com"

def test_health_endpoint():
    """Test GET /api/health endpoint"""
    print("\n=== Testing GET /api/health ===")
    try:
        response = requests.get(f"{BASE_URL}/api/health", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if 'status' in data and data['status'] == 'ok' and 'timestamp' in data:
                print("✅ Health endpoint working correctly")
                return True
            else:
                print("❌ Health endpoint response format incorrect")
                return False
        else:
            print(f"❌ Health endpoint failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Health endpoint error: {str(e)}")
        return False

def test_reservations_post_valid():
    """Test POST /api/reservations with valid data"""
    print("\n=== Testing POST /api/reservations (Valid Data) ===")
    
    # Calculate a future date
    future_date = (datetime.now() + timedelta(days=30)).strftime("%Y-%m-%d")
    
    valid_data = {
        "name": "Priya Sharma",
        "phone": "+91 9876543210",
        "email": "priya@test.com",
        "date": future_date,
        "time": "7:00 PM",
        "guests": "2",
        "occasion": "Anniversary",
        "specialRequests": "Window table please"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/reservations",
            json=valid_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 201:
            data = response.json()
            if data.get('success') and 'data' in data:
                print("✅ Reservation creation successful")
                return True, data.get('data', {}).get('id')
            else:
                print("❌ Reservation response format incorrect")
                return False, None
        else:
            print(f"❌ Reservation creation failed with status {response.status_code}")
            return False, None
            
    except Exception as e:
        print(f"❌ Reservation creation error: {str(e)}")
        return False, None

def test_reservations_post_invalid():
    """Test POST /api/reservations with invalid data"""
    print("\n=== Testing POST /api/reservations (Invalid Data) ===")
    
    invalid_data = {
        "email": "test@test.com"
        # Missing required fields: name, phone, date, time, guests
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/reservations",
            json=invalid_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 400:
            data = response.json()
            if 'error' in data:
                print("✅ Validation error handling working correctly")
                return True
            else:
                print("❌ Error response format incorrect")
                return False
        else:
            print(f"❌ Expected 400 status code, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Invalid reservation test error: {str(e)}")
        return False

def test_contact_post_valid():
    """Test POST /api/contact with valid data"""
    print("\n=== Testing POST /api/contact (Valid Data) ===")
    
    valid_data = {
        "name": "Anjali Mehta",
        "email": "anjali@test.com",
        "phone": "+91 9876543210",
        "subject": "Reservation Enquiry",
        "message": "I would like to book for 10 people"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/contact",
            json=valid_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 201:
            data = response.json()
            if data.get('success') and 'data' in data:
                print("✅ Contact form submission successful")
                return True, data.get('data', {}).get('id')
            else:
                print("❌ Contact response format incorrect")
                return False, None
        else:
            print(f"❌ Contact form submission failed with status {response.status_code}")
            return False, None
            
    except Exception as e:
        print(f"❌ Contact form submission error: {str(e)}")
        return False, None

def test_contact_post_invalid():
    """Test POST /api/contact with invalid data"""
    print("\n=== Testing POST /api/contact (Invalid Data) ===")
    
    invalid_data = {
        "name": "Test"
        # Missing required fields: email, message
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/contact",
            json=invalid_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 400:
            data = response.json()
            if 'error' in data:
                print("✅ Contact validation error handling working correctly")
                return True
            else:
                print("❌ Error response format incorrect")
                return False
        else:
            print(f"❌ Expected 400 status code, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Invalid contact test error: {str(e)}")
        return False

def test_reservations_get():
    """Test GET /api/reservations endpoint"""
    print("\n=== Testing GET /api/reservations ===")
    try:
        response = requests.get(f"{BASE_URL}/api/reservations", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if 'success' in data and 'data' in data and isinstance(data['data'], list):
                print("✅ Reservations list endpoint working correctly")
                print(f"Found {len(data['data'])} reservations")
                return True
            else:
                print("❌ Reservations list response format incorrect")
                return False
        else:
            print(f"❌ Reservations list failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Reservations list error: {str(e)}")
        return False

def main():
    """Run all backend API tests"""
    print("🧪 Starting Backend API Tests for The Reef Rooftop Restaurant")
    print(f"Base URL: {BASE_URL}")
    
    results = {}
    
    # Test all endpoints
    results['health'] = test_health_endpoint()
    results['reservations_post_valid'] = test_reservations_post_valid()[0]
    results['reservations_post_invalid'] = test_reservations_post_invalid()
    results['contact_post_valid'] = test_contact_post_valid()[0]
    results['contact_post_invalid'] = test_contact_post_invalid()
    results['reservations_get'] = test_reservations_get()
    
    # Summary
    print("\n" + "="*60)
    print("📊 TEST SUMMARY")
    print("="*60)
    
    passed = sum(1 for result in results.values() if result)
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name}: {status}")
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All backend API tests passed!")
        return True
    else:
        print("⚠️  Some backend API tests failed")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)