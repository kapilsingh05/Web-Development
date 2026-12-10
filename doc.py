def objective_function(x):
    return -(x - 3) ** 2 + 9  

def hill_climbing(start, step=1):     
    current = start      
  
    while True:
        current_value = objective_function(current)
        
        # Generate two neighbors         
        left = current - step         
        right = current + step          

        left_value = objective_function(left)         
        right_value = objective_function(right)          
        
        # Select the better neighbor         
        if left_value > current_value:             
            current = left          
          
        elif right_value > current_value:             
            current = right          
          
        else:             
          break      
      
    return current, objective_function(current)  

# Starting point 
start = 0  

solution, value = hill_climbing(start)  

print("Best solution:", solution) 
print("Maximum value:", value)  
