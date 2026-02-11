import time

def simple_interval_recorder():
    """Простая версия записи интервалов"""
    intervals = []
    last_time = None
    
    print("Нажимайте Enter для записи интервала (Ctrl+C для выхода)")
    
    try:
        while True:
            input()  # Ждем нажатия Enter
            current_time = time.time()
            
            if last_time is not None:
                interval = round(current_time - last_time, 3)
                intervals.append(interval)
                print(f"[{', '.join(f'{x:.3f}' for x in intervals)}]")
            
            last_time = current_time
            
    except KeyboardInterrupt:
        print(f"\nИтоговый список: {intervals}")
        return intervals

if __name__ == "__main__":
    simple_interval_recorder()
